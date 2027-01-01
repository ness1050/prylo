import { db } from './supabase';
import type { Booking, Item } from '../types';
import { quote } from '../utils/pricing';

// Sample data for demo mode only.
const sample = (label: string, colour: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#12121c"/><text fill="${colour}" x="200" y="158" font-size="24" font-family="sans-serif" text-anchor="middle">${label}</text></svg>`)}`;
const demo: Item[] = ([['Cordless drill','Tools','Södermalm',9000,50000],['Mirrorless camera','Cameras','Solna',35000,200000],['4-person tent','Outdoor','Uppsala',15000,60000]] as const)
  .map(([title, category, location, price_ore, deposit_ore], i) => ({ id: String(i + 1), title, category, location, price_ore, deposit_ore, description: 'Sample listing.', created_at: '2027-01-01', images: [sample(`${title}, sample 1`, '#22e4ff'), sample(`${title}, sample 2`, '#ff3dcb')] }));
const demoBookings: Booking[] = [];

export async function listItems(): Promise<Item[]> {
  if (!db) return [...demo];
  const { data, error } = await db.from('items').select().order('created_at', { ascending: false }).limit(60);
  if (error) throw error;
  return data.map(({ image_paths, ...row }) => ({ ...row, images: (image_paths as string[]).map(p => db!.storage.from('item-images').getPublicUrl(p).data.publicUrl) }));
}
export async function addItem(item: Omit<Item, 'id' | 'images' | 'created_at'>, photos: Blob[]) {
  if (photos.length < 2 || photos.length > 3) throw new Error('Add 2 or 3 photos.');
  if (!db) { demo.unshift({ ...item, id: String(Date.now()), created_at: new Date().toISOString(), images: photos.map(p => URL.createObjectURL(p)) }); return; }
  const user = (await db.auth.getUser()).data.user;
  if (!user) throw new Error('Sign in to publish.');
  const bucket = db.storage.from('item-images'), paths: string[] = [];
  try {
    for (const photo of photos) {
      const path = `${user.id}/${crypto.randomUUID()}.jpg`;
      const { error } = await bucket.upload(path, photo, { contentType: 'image/jpeg' });
      if (error) throw error;
      paths.push(path);
    }
    const { error } = await db.from('items').insert({ ...item, image_paths: paths });
    if (error) throw error;
  } catch (err) {
    if (paths.length) await bucket.remove(paths);
    throw err;
  }
}
export async function requestBooking(item: Item, start_date: string, end_date: string) {
  const row = { item_id: item.id, start_date, end_date };
  if (!db) { demoBookings.push({ ...row, id: String(Date.now()), status: 'pending', total_ore: quote(item.price_ore, item.deposit_ore, start_date, end_date)!.total }); return; }
  const { error } = await db.from('bookings').insert(row);
  if (error) throw error;
}
export async function listBookings(): Promise<Booking[]> {
  if (!db) return [...demoBookings];
  const { data, error } = await db.from('bookings').select().order('start_date');
  if (error) throw error;
  return data;
}
