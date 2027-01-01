import { motion } from 'motion/react';
import Hero from './Hero';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { listItems } from '../../services/api';
import { useLoad } from '../../services/useLoad';
import { categories } from '../../types';
import { kr, uploaded } from '../../utils/pricing';
export default function HomePage() {
  const { data, status } = useLoad(listItems);
  const [q, setQ] = useState(''), [cat, setCat] = useState(''), [cheap, setCheap] = useState(false);
  const shown = data.filter(i => (!cat || i.category === cat) && `${i.title} ${i.description} ${i.location}`.toLowerCase().includes(q.toLowerCase()));
  if (cheap) shown.sort((a, b) => a.price_ore - b.price_ore);
  return <>
    <Hero />
    <h2 id="items" className="scroll-mt-24">Items to rent</h2>
    <div className="grid gap-3 sm:grid-cols-3">
      <input className="field" type="search" aria-label="Search" placeholder="Search items or area" value={q} onChange={e => setQ(e.target.value)} />
      <select className="field" aria-label="Category" value={cat} onChange={e => setCat(e.target.value)}><option value="">All categories</option>{categories.map(c => <option key={c}>{c}</option>)}</select>
      <label className="p-3"><input type="checkbox" checked={cheap} onChange={e => setCheap(e.target.checked)} /> Lowest price first</label>
    </div>
    <p role="status">{status || (shown.length ? '' : 'No items match.')}</p>
    <div className="grid-cards">{shown.map((i, n) => <motion.div key={i.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -8 }} transition={{ delay: (n % 3) * 0.08 }}><Link to={`/items/${i.id}`} className="card">{i.images[0] && <img src={i.images[0]} alt={i.title} loading="lazy" className="-mx-3 -mt-3 mb-3 aspect-[4/3] w-[calc(100%+24px)] max-w-none object-cover" />}<h3 className="text-lg font-bold">{i.title}</h3><p>{i.category}, {i.location}</p><p className="font-semibold">{kr(i.price_ore)} per day</p><p className="text-sm">Uploaded {uploaded(i.created_at)}</p></Link></motion.div>)}</div>
  </>;
}
