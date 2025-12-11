import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Enrutador } from "react-router-dom";
import { BarraNavegacion } from "./components/BarraNavegacion";
import { Portada } from "./components/Portada";
import { Resultados } from "./components/Resultados";
import { Encuestas } from "./components/Encuestas";
import { Contacto } from "./components/Contacto";
import { PieDePagina } from "./components/PieDePagina";
import { useEffect } from 'react';

function App() {
  
  useEffect(() => {
    console.log("✅ [EXITO] Componente <App /> montado. La aplicación está viva.");
  }, []);

  return (

    <Enrutador 
      basename="/PortafolioLuisTorresPuebla"
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <div className="App">
        {console.log("[8] Renderizando estructura principal...")}
        <BarraNavegacion />
        <Portada />
        <Encuestas />
        <Resultados />
        <Contacto />
        <PieDePagina />
      </div>
    </Enrutador>
  );
}

export default App;