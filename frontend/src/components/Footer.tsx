import { Link } from 'react-router-dom';
import { db } from '../services/supabase';
const links = [['how', 'How it works'], ['terms', 'Terms'], ['privacy', 'Privacy'], ['cookies', 'Cookies'], ['support', 'Support']];
export default function Footer() {
  return <footer className="mt-16 border-t border-slate-300 py-6 text-sm">
    <nav aria-label="Legal and support" className="flex flex-wrap gap-4">
      {links.map(([page, label]) => <Link key={page} to={`/info/${page}`}>{label}</Link>)}
    </nav>
    <p className="mt-3">{db ? 'Test version. Payments are off.' : 'Demo mode: sample data, cleared on reload.'}</p>
  </footer>;
}
