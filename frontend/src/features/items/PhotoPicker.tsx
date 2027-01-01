import { useState } from 'react';
export interface Photo { blob: Blob; url: string }

/** Redraws the image as a JPEG, which resizes it and removes metadata such as GPS position. */
async function prepare(file: File): Promise<Photo> {
  const img = await createImageBitmap(file), scale = Math.min(1, 1600 / Math.max(img.width, img.height));
  const canvas = document.createElement('canvas');
  canvas.width = img.width * scale; canvas.height = img.height * scale;
  canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob>((ok, no) => canvas.toBlob(b => b ? ok(b) : no(new Error('empty')), 'image/jpeg', 0.85));
  return { blob, url: URL.createObjectURL(blob) };
}

export default function PhotoPicker({ photos, onChange }: { photos: Photo[]; onChange: (p: Photo[]) => void }) {
  const [error, setError] = useState('');
  async function add(files: File[]) {
    if (photos.length + files.length > 3) return setError('You can add at most 3 photos.');
    try { onChange([...photos, ...await Promise.all(files.map(prepare))]); setError(''); }
    catch { setError('That file could not be read as an image.'); }
  }
  return <fieldset className="mb-4">
    <legend className="font-semibold">Photos (2 to 3), {photos.length} added</legend>
    {photos.length < 3 && <input className="field" type="file" aria-label="Add photos" accept="image/jpeg,image/png,image/webp" multiple onChange={e => { add([...e.target.files!]); e.target.value = ''; }} />}
    <div className="grid grid-cols-3 gap-2">{photos.map((p, n) => <div key={p.url}><img src={p.url} alt={`Selected photo ${n + 1}`} className="aspect-square w-full rounded object-cover" /><button type="button" className="underline" onClick={() => onChange(photos.filter(x => x !== p))}>Remove photo {n + 1}</button></div>)}</div>
    <p role="alert">{error}</p>
  </fieldset>;
}
