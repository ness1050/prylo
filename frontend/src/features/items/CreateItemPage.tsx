import { useState, type FormEvent } from 'react';
import { addItem } from '../../services/api';
import PhotoPicker, { type Photo } from './PhotoPicker';
import { categories } from '../../types';
export default function CreateItemPage() {
  const [msg, setMsg] = useState(''), [photos, setPhotos] = useState<Photo[]>([]), [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, v = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (photos.length < 2) return setMsg('Add at least 2 photos.');
    setBusy(true);
    try {
      await addItem({ title: v.title, description: v.description, category: v.category, location: v.location, price_ore: Math.round(+v.price * 100), deposit_ore: Math.round(+v.deposit * 100) }, photos.map(p => p.blob));
      setPhotos([]);
      form.reset(); setMsg('Published.');
    } catch (err) { setMsg((err as Error).message); }
    setBusy(false);
  }
  return <><h1>List an item</h1><form onSubmit={submit} className="ticket">
    <label>Title<input className="field" name="title" maxLength={80} required /></label>
    <label>Category<select className="field" name="category">{categories.map(c => <option key={c}>{c}</option>)}</select></label>
    <label>Area<input className="field" name="location" maxLength={60} required /></label>
    <label>Description<textarea className="field" name="description" maxLength={600} required /></label>
    <label>Price per day (SEK)<input className="field" name="price" type="number" min={1} max={100000} required /></label>
    <label>Deposit (SEK)<input className="field" name="deposit" type="number" min={0} max={100000} defaultValue={0} required /></label>
    <PhotoPicker photos={photos} onChange={setPhotos} />
    <button className="btn" disabled={busy}>Publish listing</button><p role="status">{msg}</p>
  </form></>;
}
