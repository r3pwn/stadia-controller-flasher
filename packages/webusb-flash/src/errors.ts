/**
 * Raised when the HID connection drops mid-operation (the reference
 * `handleHIDDeviceDisconnection`). Callers treat this as "the controller was
 * unplugged" and offer to restart the step.
 */
export class HidDeviceDisconnectedError extends Error {
  constructor() {
    super('HID device disconnected');
    this.name = 'HidDeviceDisconnectedError';
  }
}
