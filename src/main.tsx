import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ProveedorConfirmacion } from './components/ConfirmModal';
import './index.css';

const contenedorRaiz = document.getElementById('root');
if (!contenedorRaiz) {
  throw new Error('No se encontró el elemento raíz #root en index.html');
}

createRoot(contenedorRaiz).render(
  <StrictMode>
    <ProveedorConfirmacion>
      <App />
    </ProveedorConfirmacion>
  </StrictMode>,
);
