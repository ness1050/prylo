import { useParams } from 'react-router-dom';
// Drafts: legal review needed before real use.
const pages: Record<string, [string, string]> = {
  how: ['How it works', 'Find an item, request dates, then agree on handover with the owner and return it on time.'],
  terms: ['Terms (draft)', 'Pyrlo is a test service. Requests do not create a paid rental. Only list items you own and may lawfully rent out. Operator: [company details].'],
  privacy: ['Privacy (draft)', 'With accounts enabled we process your email, listings and bookings to provide the service (contract). Supabase stores the data; GitHub Pages and Google Fonts receive your IP address. You may request access, correction, export or deletion, and may complain to IMY. Controller: [name and email].'],
  cookies: ['Cookies (draft)', 'No advertising or analytics cookies. Your sign-in session is kept in browser local storage.'],
  support: ['Support', 'Payments are not enabled. Contact: [support email].'],
};
export default function InfoPage() {
  const [title, text] = pages[useParams().page ?? ''] ?? ['Page not found', ''];
  return <article className="max-w-prose"><h1>{title}</h1><p>{text}</p></article>;
}
