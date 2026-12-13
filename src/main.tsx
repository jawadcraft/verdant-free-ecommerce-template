import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { ThemeManager } from './components/layout/ThemeManager';
import './styles/variables.css';
import './styles/themes.css';
import './styles/base.css';
import './styles/components.css';
import './styles/storefront.css';
import './styles/pages.css';
import './styles/account.css';
import './styles/admin.css';
import './styles/animations.css';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <ThemeManager />
      <App />
    </BrowserRouter>
  </StrictMode>,
);
