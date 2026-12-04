import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/tokens.css';
import './styles/global.css';

// Punto de entrada principal de la aplicación React
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
