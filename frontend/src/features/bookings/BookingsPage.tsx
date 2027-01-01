import { listBookings } from '../../services/api';
import { useLoad } from '../../services/useLoad';
import { kr } from '../../utils/pricing';
export default function BookingsPage() {
  const { data, status } = useLoad(listBookings);
  return <><h1>My bookings</h1><p role="status">{status || (data.length ? '' : 'No bookings yet.')}</p>
    <div className="grid-cards">{data.map(b => <p key={b.id} className="card">{b.start_date} to {b.end_date}<br />{kr(b.total_ore)}, {b.status}</p>)}</div></>;
}
