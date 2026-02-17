export function formatCurrency(cents: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function formatWeeks(weeks: number): string {
  if (weeks <= 1) return "1 week";
  if (weeks < 4) return `${weeks} weeks`;
  const months = Math.round(weeks / 4);
  return months === 1 ? "~1 month" : `~${months} months`;
}
