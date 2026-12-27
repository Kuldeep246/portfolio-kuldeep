import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { NotFound } from './components/NotFound/NotFound';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NotFound />
  </StrictMode>,
);
