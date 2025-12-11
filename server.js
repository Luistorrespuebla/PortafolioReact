require('dotenv').config();
const express = require("express");
const path = require("path");

const aplicacion = express();
const PUERTO = process.env.PORT || 5000;

console.log("Iniciando servidor...");
console.log(`Puerto definido: ${PUERTO}`);

const RUTA_BASE = "/PortafolioLuisTorresPuebla"; 
console.log(`Configurando ruta base: ${RUTA_BASE}`);

try {
  const rutaBuild = path.join(__dirname, 'build');
  console.log(`Sirviendo archivos estáticos desde: ${rutaBuild}`);
  
  aplicacion.use(RUTA_BASE, express.static(rutaBuild));
} catch (error) {
  console.error("Error al configurar carpeta estática:", error);
}

aplicacion.get(`${RUTA_BASE}/*`, (peticion, respuesta) => {
  console.log(`Petición de navegación recibida en: ${peticion.url}`);
  const rutaIndex = path.join(__dirname, 'build', 'index.html');
  
  respuesta.sendFile(rutaIndex, (error) => {
    if (error) {
      console.error("Error enviando index.html:", error);
      respuesta.status(500).send(error);
    } else {
      console.log("index.html enviado correctamente.");
    }
  });
});

aplicacion.listen(PUERTO, () => {
  console.log(`Servidor escuchando en puerto ${PUERTO}`);
  console.log(`La aplicación debería ser accesible en tu dominio seguido de ${RUTA_BASE}`);
});