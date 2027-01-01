import { createRoot } from 'react-dom/client';
import { HashRouter, MemoryRouter } from 'react-router-dom';
import App from './app/App';
import './index.css';

// Sandboxed previews have no usable address, so keep the route in memory there.
function hasWebAddress() {
  try { new URL('/', location.origin !== 'null' ? location.origin : location.href); return true; } catch { return false; }
}
const Router = hasWebAddress() ? HashRouter : MemoryRouter;
createRoot(document.getElementById('root')!).render(<Router><App /></Router>);
