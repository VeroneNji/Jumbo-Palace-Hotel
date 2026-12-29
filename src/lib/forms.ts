// Small, dependency-free form helpers.

/** Today's date as YYYY-MM-DD in the visitor's own timezone. */
export function todayISO(): string {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export function isValidPhone(value: string): boolean {
  const digits = value.replace(/[^\d]/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/** Whole nights between two YYYY-MM-DD dates. */
export function nightsBetween(from: string, to: string): number {
  if (!from || !to) return 0;
  const diff = new Date(to).getTime() - new Date(from).getTime();
  return diff > 0 ? Math.round(diff / 86400000) : 0;
}

/** Currency shown to visitors, in XAF. */
export function formatXAF(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(amount)} XAF`;
}
