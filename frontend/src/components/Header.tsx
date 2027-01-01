import { Link } from 'react-router-dom';
import Nav from './Nav';
export default function Header() {
  return <header className="pill sticky top-3 z-20 mt-3 flex flex-wrap items-center justify-between gap-3 px-6 py-3">
    <Link to="/" className="text-2xl font-black text-white">Pyrlo</Link>
    <Nav />
  </header>;
}
