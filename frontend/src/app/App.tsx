import { Route, Routes } from 'react-router-dom';
import Layout from '../components/Layout';
import HomePage from '../features/marketplace/HomePage';
import ItemPage from '../features/items/ItemPage';
import CreateItemPage from '../features/items/CreateItemPage';
import BookingsPage from '../features/bookings/BookingsPage';
import AccountPage from '../features/authentication/AccountPage';
import InfoPage from '../features/info/InfoPage';
export default function App() {
  return <Routes><Route element={<Layout />}>
    <Route path="/items/:id" element={<ItemPage />} />
    <Route path="/list" element={<CreateItemPage />} />
    <Route path="/bookings" element={<BookingsPage />} />
    <Route path="/account" element={<AccountPage />} />
    <Route path="/info/:page" element={<InfoPage />} />
    <Route path="*" element={<HomePage />} />
  </Route></Routes>;
}
