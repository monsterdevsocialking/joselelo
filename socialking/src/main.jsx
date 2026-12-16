import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import NossaEquipa from './NossaEquipa.jsx';
import './styles.css';

const isTeamPage = window.location.pathname.replace(/\\/+$/, '') === '/nossa-equipa';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>{isTeamPage ? <NossaEquipa /> : <App />}</React.StrictMode>
);