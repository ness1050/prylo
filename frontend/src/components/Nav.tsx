import { Calendar, PlusCircle, Search, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
const links = [['/', 'Browse', Search], ['/list', 'List an item', PlusCircle], ['/bookings', 'My bookings', Calendar], ['/account', 'Account', User]] as const;
export default function Nav() {
  return <nav aria-label="Main" className="flex flex-wrap gap-4 font-semibold">
    {links.map(([to, label, Icon]) => <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? 'underline underline-offset-8' : '')}><Icon size={16} className="mr-1 inline" aria-hidden="true" />{label}</NavLink>)}
  </nav>;
}
