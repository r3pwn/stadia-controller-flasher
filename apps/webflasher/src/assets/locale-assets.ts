// Locale-prefixed Chrome dialog diagrams. The reference resolves them via
// `Ve("Chrome_dialog_Verify.svg", locale)` -> "Chrome_dialog_Verify_<locale>.svg".
// We load the whole set eagerly and pick by locale, falling back to en-US.

export const LOCALE = document.documentElement.lang || 'en-US';

const verifyDialogs = import.meta.glob(
  './Chrome_dialog_Verify_*.svg',
  { eager: true },
) as Record<string, { default: string }>;

const downloadDialogs = import.meta.glob(
  './Chrome_dialog_Download_*.svg',
  { eager: true },
) as Record<string, { default: string }>;

const installDialogs = import.meta.glob(
  './Chrome_dialog_Install_*.svg',
  { eager: true },
) as Record<string, { default: string }>;

function pick(
  set: Record<string, { default: string }>,
  prefix: string,
  locale: string,
): string {
  const entry =
    set[`./${prefix}_${locale}.svg`] ?? set[`./${prefix}_en-US.svg`];
  if (!entry) {
    throw new Error(`No ${prefix} diagram for locale ${locale}`);
  }
  return entry.default;
}

export function verifyDialogSrc(locale: string = LOCALE): string {
  return pick(verifyDialogs, 'Chrome_dialog_Verify', locale);
}

export function downloadDialogSrc(locale: string = LOCALE): string {
  return pick(downloadDialogs, 'Chrome_dialog_Download', locale);
}

export function installDialogSrc(locale: string = LOCALE): string {
  return pick(installDialogs, 'Chrome_dialog_Install', locale);
}
