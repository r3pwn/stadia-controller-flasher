import { HidDeviceDisconnectedError } from './errors';
import { getFirmwareURL } from './firmware';
import { FLASH_TYPES, MCU_TYPES, inspectFirmwareImage } from './firmware-image';
import type { ProgressCallback } from './types';
import { DEVICE_IDS } from './device-ids';

/**
 * A reply from the controller's HID interface. Either a raw command reply
 * (`payload`) or a data reply carrying read memory (`data`).
 */
export interface HidReply {
  data?: ArrayBuffer;
  payload?: ArrayBuffer;
  /** The SDP-load result word (8137/309 path only). */
  result?: number;
}

/**
 * A command to send to the controller (reference `wj`/`xj` layout).
 */
export interface HidCommand {
  P: number;
  flags: number;
  parameters: number[];
}

/**
 * The 10-second input-report wait bound (reference `Sc`).
 */
const HID_WAIT_TIMEOUT_MS = 10_000;

function toHex(num: number): string {
  return Number(num).toString(16).padStart(8, '0');
}

function timeout(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Race a pending reply against a 10-second timeout (reference `Yi`/`Sc`).
 */
function waitForWithTimeout<T>(promise: Promise<T>): Promise<T> {
  return Promise.race([
    promise,
    timeout(HID_WAIT_TIMEOUT_MS).then(() => {
      throw new Error('Timed out waiting for HID input report');
    }),
  ]);
}

/**
 * Copy one buffer into another, byte by byte (reference `ej`).
 */
function copyInto(src: ArrayBuffer, dst: ArrayBuffer): void {
  if (src.byteLength > dst.byteLength) {
    throw new Error(
      `Source length of ${src.byteLength} exceeds target length of ${dst.byteLength}`,
    );
  }
  const s = new DataView(src);
  const d = new DataView(dst);
  for (let i = 0; i < src.byteLength; i++) d.setUint8(i, s.getUint8(i));
}

/**
 * Stamp a payload into a report buffer (reference `vj`): a zero tag byte, a
 * little-endian length at offset 1, then the payload at offset 3.
 */
function setPayloadView(report: ArrayBuffer, buffer: ArrayBuffer): void {
  const r = new DataView(report);
  const b = new DataView(buffer);
  r.setUint8(0, 0);
  r.setUint16(1, buffer.byteLength, true);
  for (let i = 0; i < buffer.byteLength; i++) r.setUint8(3 + i, b.getUint8(i));
}

/**
 * Extract the payload from a raw report (reference `wj`): read the
 * little-endian length at offset 1, then copy the payload from offset 3.
 */
function parsePayload(view: DataView): ArrayBuffer {
  const length = view.getUint16(1, true);
  const buffer = new ArrayBuffer(length);
  const out = new DataView(buffer);
  for (let i = 0; i < length; i++) out.setUint8(i, view.getUint8(i + 3));
  return buffer;
}

/**
 * Parse a command reply (reference `xj`): a command byte, a flags byte, a
 * parameter count at offset 3, then little-endian uint32 parameters.
 */
function parseCommand(view: DataView): HidCommand {
  const P = view.getUint8(0);
  const flags = view.getUint8(1);
  const count = view.getUint8(3);
  const parameters: number[] = [];
  for (let i = 0; i < count; i++) parameters.push(view.getUint32(4 + 4 * i, true));
  return { P, flags, parameters };
}

/**
 * Remap a 0-100 progress value into a [start, end] band (reference `Wi`).
 */
function mapProgress(
  callback: ProgressCallback | undefined,
  start: number,
  end: number,
): ProgressCallback | undefined {
  return callback
    ? (percent: number) => callback(start + (percent / 100) * (end - start))
    : undefined;
}

/**
 * A FIFO of promises used to bridge async `inputreport` events back to the
 * awaiting call sites (reference `Li`/`Mi`/`Ni`/`Oi`). Resolving with a
 * thenable adopts its value, matching the reference use of
 * `resolve(promise)`.
 */
class PromiseQueue<T> {
  private resolvers: {
    resolve: (value: T | PromiseLike<T>) => void;
    reject: (reason: unknown) => void;
  }[] = [];
  private promises: Promise<T>[] = [];

  next(): Promise<T> {
    if (this.promises.length === 0) this.enqueue();
    return this.promises.shift() as Promise<T>;
  }

  /**
   * Resolve (or reject) the head of the queue. Passing a thenable adopts its
   * value, matching the reference use of `resolve(promise)`.
   */
  resolveNext(value: T | Error | PromiseLike<T>): void {
    if (this.resolvers.length === 0) this.enqueue();
    const r = this.resolvers.shift() as {
      resolve: (value: T | PromiseLike<T>) => void;
      reject: (reason: unknown) => void;
    };
    if (value instanceof Error) r.reject(value);
    else r.resolve(value);
  }

  private enqueue(): void {
    this.promises.push(
      new Promise<T>((resolve, reject) => {
        this.resolvers.push({ resolve, reject });
      }),
    );
  }
}

/**
 * A connection to a controller over WebHID, wrapping the low-level report
 * protocol (reference `Zi` and the `bj`–`xj` helper family).
 */
export class ControllerHidConnection {
  readonly device: HIDDevice;
  private readonly sdpResultQueue = new PromiseQueue<HidReply>();
  private readonly replyQueue = new PromiseQueue<HidReply>();

  constructor(device: HIDDevice) {
    this.device = device;
    device.addEventListener('inputreport', (c) => {
      console.debug(c);
      if (device.vendorId === 8137 && device.productId === 309 && c.reportId === 4) {
        const result = c.data.getUint32(0, false);
        this.sdpResultQueue.resolveNext({ result });
      } else if (device.vendorId === 5538 && device.productId === 115) {
        if (c.reportId === 3) this.onCommandReply(c.data);
        else if (c.reportId === 4) this.onDataReply(c.data);
        else this.replyQueue.resolveNext(new Error('unknown reply packet type ' + c.reportId));
      }
    });
  }

  async open(): Promise<void> {
    if (this.device.opened) return;
    await this.device.open();
  }

  async close(): Promise<void> {
    await this.device.close();
  }

  async reset(): Promise<void> {
    console.log('Resetting device...');
    await this.sendCommand({ P: 11, flags: 0, parameters: [] });
  }

  /**
   * Upload an SDP image (the flashloader) to the 8137/309 device (reference
   * `bj`). Sends the load command, streams the image in report-sized chunks,
   * waits for the result word, then sends the finalise command.
   */
  async uploadSdpImage(image: ArrayBuffer): Promise<void> {
    const onDisconnect = (event: HIDConnectionEvent): void => {
      if (event.device === this.device) {
        this.sdpResultQueue.resolveNext(new HidDeviceDisconnectedError());
      }
    };
    navigator.hid.addEventListener('disconnect', onDisconnect);
    try {
      await this.sendSdpCommand({
        P: 1028,
        address: 536870912,
        sub: 0,
        length: image.byteLength,
        data: 0,
      });
      for (let offset = 0; offset < image.byteLength; ) {
        const report = this.getReportBuffer(2);
        const end = Math.min(offset + report.byteLength, image.byteLength);
        copyInto(image.slice(offset, end), report);
        await this.device.sendReport(2, report);
        offset = end;
      }
      const reply = await waitForWithTimeout(this.sdpResultQueue.next());
      console.log('SDP load result: 0x' + toHex(reply.result ?? 0));
      await this.sendSdpCommand({
        P: 2827,
        address: 536871936,
        sub: 0,
        length: 0,
        data: 0,
      });
    } finally {
      navigator.hid.removeEventListener('disconnect', onDisconnect);
    }
  }

  /**
   * Upload a full firmware image to the 5538/115 device (reference `fj`):
   * detect the MCU and flash type, configure the flash, clear the GPR flags,
   * flash the IVT (if bootable) and the image, set the partition GPR, then
   * reset.
   */
  async uploadFirmware(image: ArrayBuffer, onProgress?: ProgressCallback): Promise<void> {
    const onDisconnect = (event: HIDConnectionEvent): void => {
      if (event.device === this.device) {
        this.replyQueue.resolveNext(new HidDeviceDisconnectedError());
      }
    };
    navigator.hid.addEventListener('disconnect', onDisconnect);
    try {
      console.log('Detecting MCU type...');
      const mcu = await this.detectMcuType();
      console.log('MCU: ' + mcu);
      onProgress?.(1);

      console.log('Detecting Flash type...');
      const flash = await this.detectFlashType();
      console.log('Flash: ' + flash);
      onProgress?.(2);

      console.log('Setting up flash');
      await this.setupFlash(flash);
      onProgress?.(3);

      console.log('Clearing GPR flags');
      await this.writeWord(1074757680, 0);
      await this.writeWord(1074757684, 0);
      await this.writeWord(1074757688, 0);
      onProgress?.(4);

      const info = inspectFirmwareImage(image);
      onProgress?.(5);
      if (info.bootable) {
        console.log('Extracting IVT and flashing');
        const ivt = image.slice(info.ivtStart, info.ivtStart + info.ivtSize);
        await this.writeIvt(ivt, mapProgress(onProgress, 5, 10));
      }

      console.log(`Flashing to ${info.partition.name} at 0x${info.partition.offset}`);
      await this.writeFirmware(image, info.partition.offset, mapProgress(onProgress, 10, 99));

      if (info.partition.id === 1) await this.writeWord(1074757688, 1);
      else if (info.partition.id === 2) await this.writeWord(1074757688, 2);

      onProgress?.(100);
      console.log('Resetting device');
      try {
        await this.reset();
        console.log('Device reset complete');
      } catch (err) {
        if (err instanceof HidDeviceDisconnectedError) {
          console.log('Device disconnected, assuming reset to be complete');
        } else {
          console.log(err);
        }
      }
    } finally {
      navigator.hid.removeEventListener('disconnect', onDisconnect);
    }
  }

  /**
   * Read the MCU type from the controller (reference `gj`).
   */
  async detectMcuType(): Promise<string> {
    const address = await this.readWord(1074627168);
    const mcu = MCU_TYPES.get(address);
    if (!mcu) throw new Error('Unknown MCU type for 0x' + toHex(address));
    return mcu;
  }

  /**
   * Load the flash vendor-id flashloader, configure the detection registers
   * and poll for the flash type (reference `hj`).
   */
  async detectFlashType(): Promise<string> {
    const flashloader = await getFirmwareURL('flashloader_fcb_get_vendor_id.bin');
    await this.writeToMemory(8192, flashloader);
    await this.configureFlashRegisters();
    console.log('Configuring registers to get flash type');
    await this.setRegisterBits(128, 2147483648, true);
    await this.setRegisterBits(20, 30, true);
    await this.setRegisterBits(160, 0, false);
    await this.setRegisterBits(184, 1, false);
    await this.setRegisterBits(188, 1, false);
    await this.setRegisterBits(164, 2, false);
    await this.setRegisterBits(176, 1, false);
    console.log('Waiting for flash detection');
    let vendorId = 0;
    while (vendorId === 0) vendorId = await this.readFlashVendorId();
    const flash = FLASH_TYPES.get(vendorId);
    if (!flash) {
      throw new Error('Unknown flash type for 0x' + Number(vendorId).toString(16).padStart(4, '0'));
    }
    return flash;
  }

  /**
   * Configure the flash for the detected type (reference `ij`).
   */
  async setupFlash(flash: string): Promise<void> {
    if (flash === 'Giga-16m') {
      await this.writeWord(8192, 3221225990);
    } else if (flash !== 'Winbond-16m') {
      throw new Error('unknown flash type ' + flash);
    } else {
      const buffer = await getFirmwareURL('flashloader_fcb_w25q128jw.bin');
      await this.writeToMemory(8192, buffer);
    }
    await this.configureFlashRegisters();
  }

  /**
   * Write the IVT to the fixed IVT address (reference `kj`).
   */
  async writeIvt(buffer: ArrayBuffer, onProgress?: ProgressCallback): Promise<void> {
    await this.eraseMemory(1610616832, buffer.byteLength, mapProgress(onProgress, 0, 50));
    await this.writeToMemory(1610616832, buffer, mapProgress(onProgress, 50, 100));
  }

  /**
   * Write a firmware image to a partition offset (reference `lj`).
   */
  async writeFirmware(buffer: ArrayBuffer, offset: number, onProgress?: ProgressCallback): Promise<void> {
    await this.eraseMemory(offset, buffer.byteLength, mapProgress(onProgress, 0, 50));
    await this.writeToMemory(offset, buffer, mapProgress(onProgress, 50, 100));
  }

  /**
   * Read the flash vendor id register (reference `rj`).
   */
  async readFlashVendorId(): Promise<number> {
    return this.readWord(1076527360);
  }

  /**
   * OR bits into a flash register, optionally reading the current value first
   * and skipping the write if nothing changed (reference `qj`).
   */
  async setRegisterBits(offset: number, bits: number, readFirst: boolean): Promise<void> {
    let value = bits;
    if (readFirst) {
      const current = await this.readWord(1076527104 + offset);
      value = (current | bits) >>> 0;
      if (value === current) return;
    }
    await this.writeWord(1076527104 + offset, value);
  }

  /**
   * Send the flash-register configuration command (reference `pj`).
   */
  async configureFlashRegisters(): Promise<void> {
    await this.sendCommand({ P: 17, flags: 0, parameters: [9, 8192] });
  }

  /**
   * Erase memory in 16 KiB chunks (reference `mj`).
   */
  async eraseMemory(address: number, totalBytes: number, onProgress?: ProgressCallback): Promise<void> {
    console.log(`Erasing ${totalBytes} bytes from 0x${toHex(address)}`);
    let remaining = totalBytes;
    let addr = address;
    while (remaining > 0) {
      const chunk = Math.min(16384, remaining);
      console.debug(`Step: erasing 0x${toHex(chunk)} bytes from 0x${toHex(addr)}`);
      await this.sendCommand({ P: 2, flags: 0, parameters: [addr, chunk, 0] });
      addr += chunk;
      remaining -= chunk;
      onProgress?.(((totalBytes - remaining) / totalBytes) * 100);
    }
  }

  /**
   * Write memory in 512-byte chunks after a write command (reference
   * `writeToMemory`).
   */
  async writeToMemory(address: number, buffer: ArrayBuffer, onProgress?: ProgressCallback): Promise<void> {
    console.log(`Writing ${buffer.byteLength} bytes to 0x${toHex(address)}`);
    await this.sendCommand({ P: 4, flags: 1, parameters: [address, buffer.byteLength, 0] });
    const chunkSize = 512;
    for (let offset = 0; offset < buffer.byteLength; ) {
      const end = Math.min(offset + chunkSize, buffer.byteLength);
      await this.sendData(buffer.slice(offset, end));
      offset = end;
      onProgress?.((offset / buffer.byteLength) * 100);
    }
    await this.waitForReply();
    console.log('Memory write complete.');
  }

  /**
   * Set a 32-bit word (reference `jj`).
   */
  async writeWord(address: number, value: number): Promise<void> {
    console.log(`Setting *(0x${toHex(address)}) to 0x${toHex(value)}`);
    await this.sendCommand({ P: 5, flags: 0, parameters: [address, 4, value] });
  }

  /**
   * Read a 32-bit word (reference `oj`).
   */
  async readWord(address: number): Promise<number> {
    console.log(`Reading 32-bit value at 0x${toHex(address)}`);
    const reply = await this.sendCommand({ P: 3, flags: 0, parameters: [address, 4, 0] });
    if (!reply.data) throw new Error('no data received in reply');
    if (reply.data.byteLength !== 4) {
      throw new Error('invalid reply data size: ' + reply.data.byteLength);
    }
    const value = new DataView(reply.data).getUint32(0, true);
    console.log(`    *(0x${toHex(address)}) == 0x${toHex(value)}`);
    return value;
  }

  /**
   * Send a command report and wait for the reply (reference `sj`/`tj`).
   */
  async sendCommand(command: HidCommand): Promise<HidReply> {
    const payload = new ArrayBuffer(4 + 4 * command.parameters.length);
    const view = new DataView(payload);
    view.setUint8(0, command.P);
    view.setUint8(1, command.flags);
    view.setUint8(2, 0);
    view.setUint8(3, command.parameters.length);
    for (let i = 0; i < command.parameters.length; i++) {
      view.setUint32(4 * i + 4, command.parameters[i], true);
    }
    const report = this.getReportBuffer(1);
    setPayloadView(report, payload);
    await this.device.sendReport(1, report);
    return this.waitForReply();
  }

  /**
   * Send a data report (reference `uj`).
   */
  async sendData(buffer: ArrayBuffer): Promise<void> {
    const report = this.getReportBuffer(2);
    setPayloadView(report, buffer);
    await this.device.sendReport(2, report);
  }

  /**
   * Wait for the next reply, bounded by a 10-second timeout (reference
   * `tj`/`Yi`).
   */
  private waitForReply(): Promise<HidReply> {
    return waitForWithTimeout(this.replyQueue.next());
  }

  /**
   * Send the SDP command report (reference `cj`).
   */
  private async sendSdpCommand(command: {
    P: number;
    address: number;
    sub: number;
    length: number;
    data: number;
  }): Promise<void> {
    const buffer = this.getReportBuffer(1);
    const view = new DataView(buffer);
    view.setUint16(0, command.P, false);
    view.setUint32(2, command.address, false);
    view.setUint8(6, command.sub);
    view.setUint32(7, command.length, false);
    view.setUint32(11, command.data, false);
    view.setUint8(15, 0);
    await this.device.sendReport(1, buffer);
  }

  /**
   * Handle a command reply (report 3) for the 5538/115 device (reference
   * `$i`). Surfaces command/read errors, and either forwards a following data
   * reply or resolves with the raw payload.
   */
  private onCommandReply(view: DataView): void {
    const payload = parsePayload(view);
    const command = parseCommand(new DataView(payload));
    if (command.P === 160) {
      const [status, cmd] = command.parameters;
      if (status !== 0) {
        this.replyQueue.resolveNext(new Error(`Command ${cmd} failed with status ${status}`));
      }
    } else if (command.P === 163) {
      const [status] = command.parameters;
      if (status !== 0) {
        this.replyQueue.resolveNext(new Error(`ReadMemory failed with status ${status}`));
      }
    }
    if (command.flags & 1) {
      this.replyQueue.resolveNext(this.waitForReply());
    } else {
      this.replyQueue.resolveNext({ payload });
    }
  }

  /**
   * Handle a data reply (report 4) for the 5538/115 device (reference `aj`).
   * Waits for the trailing reply before resolving with the read data.
   */
  private onDataReply(view: DataView): void {
    const buffer = parsePayload(view);
    this.replyQueue.resolveNext(this.waitForReply().then(() => ({ data: buffer })));
  }

  /**
   * Size a report buffer from the device's report descriptors (reference
   * `dj`).
   */
  private getReportBuffer(reportId: number): ArrayBuffer {
    for (const collection of this.device.collections ?? []) {
      for (const report of collection.outputReports ?? []) {
        if (report.reportId === reportId) {
          let total = 0;
          for (const item of report.items ?? []) {
            total += (item.reportSize ?? 0) * (item.reportCount ?? 0);
          }
          total >>>= 3;
          console.debug(`Report length for reportId ${reportId} is ${total} bytes`);
          return new ArrayBuffer(total);
        }
      }
    }
    throw new Error('Report descriptor for reportId ' + reportId + ' not found');
  }
}

/**
 * Prompt the user to pick a Stadia Controller over WebHID (reference `um`).
 */
export async function requestHidDevice(): Promise<HIDDevice | null> {
  const start = Date.now();
  try {
    const devices = await navigator.hid.requestDevice({ filters: DEVICE_IDS });
    console.log(`requestDevice returned after ${Date.now() - start}ms`);
    return devices[0] ?? null;
  } catch (err) {
    console.log(`requestDevice returned after ${Date.now() - start}ms`);
    console.log(err);
    return null;
  }
}
