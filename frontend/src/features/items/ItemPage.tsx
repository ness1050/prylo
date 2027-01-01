import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { listItems } from '../../services/api';
import { useLoad } from '../../services/useLoad';
import { uploaded } from '../../utils/pricing';
import BookingForm from '../bookings/BookingForm';
export default function ItemPage() {
  const { id } = useParams();
  const { data, status } = useLoad(listItems);
  const item = data.find(i => i.id === id);
  if (!item) return <p role="status">{status || 'Item not found.'}</p>;
  return <article><h1>{item.title}</h1><div className="mb-4 grid gap-3 sm:grid-cols-3">{item.images.map((src, n) => <img key={src} src={src} alt={`${item.title}, photo ${n + 1}`} className="aspect-[4/3] w-full rounded-lg object-cover" />)}</div><p className="text-sm">Uploaded {uploaded(item.created_at)}</p><p>{item.description}</p><p className="mb-4">{item.category}, {item.location}</p><BookingForm item={item} /></article>;
}
