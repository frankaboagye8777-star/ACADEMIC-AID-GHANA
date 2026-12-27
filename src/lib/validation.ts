// Validation constants strictly synchronized with firebase-blueprint.json & firestore.rules
export const LIMITS = {
  fullNameMin: 2,
  fullNameMax: 120,
  guardianNameMax: 120,
  phoneMin: 9,
  phoneMax: 24,
  emailMax: 160,
  locationMin: 2,
  locationMax: 120,
  topicMax: 160,
  messageMax: 1500,
  notesMax: 1000,
  scheduleMax: 120,
  dateMax: 20,
  timeMax: 40,
  servicesMax: 10,
  subjectsMax: 20,
  subjectNameMax: 80,
  serviceTitleMax: 100,
  serviceDescMax: 360,
} as const;

export const PATTERNS = {
  phone: /^\+?[0-9\s\-()]{9,24}$/,
  email: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
  refCode: /^AAG-[0-9]{4}-[A-Z0-9]{6}$/,
} as const;

export function validatePhone(raw: string): boolean {
  const cleaned = raw.trim();
  if (cleaned.length < LIMITS.phoneMin || cleaned.length > LIMITS.phoneMax) return false;
  if (!PATTERNS.phone.test(cleaned)) return false;
  const digitsOnly = cleaned.replace(/\D/g, '');
  return digitsOnly.length >= 9 && digitsOnly.length <= 15;
}

export function validateOptionalPhone(raw: string): boolean {
  const cleaned = raw.trim();
  if (cleaned === '') return true;
  return validatePhone(cleaned);
}

export function validateOptionalEmail(raw: string): boolean {
  const cleaned = raw.trim();
  if (cleaned === '') return true;
  return cleaned.length <= LIMITS.emailMax && PATTERNS.email.test(cleaned);
}

export function generateReferenceNumber(): string {
  const year = new Date().getFullYear();
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 6; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  const suffix = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
  return `AAG-${year}-${suffix}`;
}

export function formatTimestamp(value: unknown): string {
  if (!value) return '—';
  if (typeof value === 'object' && value !== null && 'toDate' in value && typeof (value as { toDate: () => Date }).toDate === 'function') {
    const d = (value as { toDate: () => Date }).toDate();
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  if (value instanceof Date) {
    return value.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  return String(value);
}

export function exportRowsToCsv(filename: string, headers: string[], rows: (string | number | boolean | undefined)[][]): void {
  const escapeCell = (cell: string | number | boolean | undefined): string => {
    const str = cell === undefined || cell === null ? '' : String(cell);
    const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  const csvContent = [
    headers.map(escapeCell).join(','),
    ...rows.map((row) => row.map(escapeCell).join(',')),
  ].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
