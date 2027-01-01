import { useState, type FormEvent } from 'react';
import { requestBooking } from '../../services/api';
import type { Item } from '../../types';
import { kr, quote } from '../../utils/pricing';
export default function BookingForm({ item }: { item: Item }) {
  const [start, setStart] = useState(''), [end, setEnd] = useState(''), [msg, setMsg] = useState('');
  const q = quote(item.price_ore, item.deposit_ore, start, end);
  const today = new Date().toLocaleDateString('sv-SE');
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!q) return setMsg('Choose 1 to 30 days.');
    try { await requestBooking(item, start, end); setMsg('Booking requested. No payment taken.'); } catch (err) { setMsg((err as Error).message); }
  }
  return <form onSubmit={submit} className="ticket">
    <label>From<input className="field" type="date" min={today} required value={start} onChange={e => setStart(e.target.value)} /></label>
    <label>To<input className="field" type="date" min={start || today} required value={end} onChange={e => setEnd(e.target.value)} /></label>
    {q && <p className="mb-3">{q.days} days: {kr(q.subtotal)}<br />Service fee: {kr(q.fee)}<br />Deposit: {kr(item.deposit_ore)}<br /><b>Total: {kr(q.total)}</b></p>}
    <button className="btn">Request booking</button><p role="status">{msg}</p>
  </form>;
}
