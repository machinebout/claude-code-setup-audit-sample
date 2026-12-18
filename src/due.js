// Due date of an invoice: issue date plus payment terms in days (UTC, date only).
export function dueDate(issued, termsDays) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(issued)) throw new Error("issued must be YYYY-MM-DD");
  if (!Number.isInteger(termsDays) || termsDays < 0) throw new Error("termsDays must be a whole number >= 0");
  const d = new Date(issued + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + termsDays);
  return d.toISOString().slice(0, 10);
}
