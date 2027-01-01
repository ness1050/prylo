export const kr = (ore: number) => `${(ore / 100).toLocaleString('sv-SE')} kr`;
/** Preview only. The database trigger sets the real price. */
export function quote(priceOre: number, depositOre: number, start: string, end: string) {
  const days = (Date.parse(end) - Date.parse(start)) / 864e5 + 1;
  if (!(days >= 1 && days <= 30)) return null;
  const subtotal = days * priceOre, fee = Math.round(subtotal * 0.1);
  return { days, subtotal, fee, total: subtotal + fee + depositOre };
}
export const uploaded = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
