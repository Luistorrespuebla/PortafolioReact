import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportarWebVitals from './reportWebVitals';

console.log("%c [1] INICIO: src/index.js se está ejecutando", "background: #222; color: #bada55");

const elementoRaiz = document.getElementById('root');
console.log("[2] Buscando elemento 'root' en el HTML:", elementoRaiz);

if (!elementoRaiz) {
  console.error("❌ ERROR CRÍTICO: No se encontró el div con id 'root' en public/index.html");
} else {
  try {
    const raiz = ReactDOM.createRoot(elementoRaiz);
    console.log("[3] Raíz de React creada exitosamente. Intentando renderizar <App />...");
    
    raiz.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    console.log("[4] Función raiz.render() llamada sin errores inmediatos.");
  } catch (error) {
    console.error("❌ ERROR CRÍTICO al intentar renderizar la App:", error);
  }
}

reportarWebVitals(console.log);