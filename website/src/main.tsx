import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import './index.css';

// Hash routing keeps GitHub Pages project sites working without rewrite rules:
// every URL is /#/..., so the server only ever serves index.html and /404.html.
createRoot(document.getElementById('root')!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
