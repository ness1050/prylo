import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Mouse } from 'lucide-react';
import HeroScene from './HeroScene';
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia(ref);
    media.add('(prefers-reduced-motion: no-preference)', () => { gsap.from('[data-reveal]', { y: 60, opacity: 0, duration: 1, stagger: 0.18, ease: 'power4.out' }); });
    return () => media.revert();
  }, []);
  return <section ref={ref} className="holo my-4 px-6 pb-6 pt-10 md:px-16">
    <div className="grid min-h-[480px] items-center gap-6 md:grid-cols-2">
      <div>
        <h1 data-reveal>Borrow what you need nearby</h1>
        <p data-reveal className="mb-6 max-w-md text-lg font-medium">Rent gear for a few days, or earn from things you own. Share more, buy less.</p>
        <div data-reveal className="flex flex-wrap gap-3"><Link to="/list" className="btn btn-solid">List your item</Link><Link to="/info/how" className="btn btn-line">See how it works</Link></div>
      </div>
      <HeroScene />
    </div>
    <button type="button" className="mx-auto flex items-center gap-2 text-sm" onClick={() => document.getElementById('items')?.scrollIntoView()}>Scroll to browse items <Mouse size={22} aria-hidden="true" /></button>
  </section>;
}
