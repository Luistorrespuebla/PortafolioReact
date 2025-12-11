import { Col } from "react-bootstrap";

console.log("[Modulo] Cargando TarjetaPregunta.js");

export const TarjetaPregunta = (props) => {
  console.log("--> Renderizando <TarjetaPregunta /> con props:", props);
  
  const { titulo, descripcion, urlImagen } = props;

  if (!titulo) console.warn("⚠️ TarjetaPregunta recibió un título vacío");

  return (
    <Col xs={12} sm={6} md={4} className="project-card">
      <div className="proj-imgbx">
        <img
          src={urlImagen}
          alt={titulo}
          className="project-img"
          onError={(e) => console.error(`❌ Error cargando imagen en tarjeta ${titulo}:`, e)}
        />
        <div className="proj-txtx">
          <h4>{titulo}</h4>
          <span>{descripcion}</span>
        </div>
      </div>
    </Col>
  )
}