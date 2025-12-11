import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { TarjetaPregunta } from "./TarjetaPregunta";
import imgProy1 from "../assets/img/logo-python.png";
import imgProy2 from "../assets/img/logo-javascript2.jpg";
import imgProy3 from "../assets/img/logo-php.png";
import imgProy4 from "../assets/img/logo-java.jpg";
//import imgProy5 from "../assets/img/i-7.jpeg";
//import imgProy6 from "../assets/img/i-7.jpeg";
import imgProy7 from "../assets/img/logo-react.png";
import imgProy8 from "../assets/img/logo-laravel.png";
import imgProy9 from "../assets/img/logo-jsf.png";
//import imgProy10 from "../assets/img/i-10.jpeg";
import imgProy11 from "../assets/img/logo-mysql.png";
import imgProy12 from "../assets/img/logo-mongo.png";
import imgProy13 from "../assets/img/logo-posgrest.png";
//import imgProy14 from "../assets/img/i-14.jpeg";
import colorFondo2 from "../assets/img/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';
import './Projects.css'; 

export const Encuestas = () => {
  console.log("Cargando componente Encuestas con todas las imágenes...");

  // Sección 1: Preguntas 1 a 6
  const preguntasSeccion1 = [
    { titulo: "Tecnología 1", descripcion: "Lenguaje de programación", urlImagen: imgProy1 },
    { titulo: "Tecnología 2", descripcion: "Lenguaje de programación", urlImagen: imgProy2 },
    { titulo: "Tecnología 3", descripcion: "Lenguaje de programación", urlImagen: imgProy3 },
    { titulo: "Tecnología 4", descripcion: "Lenguaje de programación", urlImagen: imgProy4 },
  //  { titulo: "Tecnología 5", descripcion: "Lenguaje de programación", urlImagen: imgProy5 },
  //  { titulo: "Tecnología 6", descripcion: "Lenguaje de programación", urlImagen: imgProy6 },
  ];

  const preguntasSeccion2 = [
    { titulo: "Tecnología 5", descripcion: "Framework", urlImagen: imgProy7 },
    { titulo: "Tecnología 6", descripcion: "Framework", urlImagen: imgProy8 },
    { titulo: "Tecnología 7", descripcion: "Framework", urlImagen: imgProy9 },
    //{ titulo: "Pregunta 10", descripcion: "¿Es ético su uso?", urlImagen: imgProy10 },
  ];

  const preguntasSeccion3 = [
    { titulo: "Tecnología 8", descripcion: "Gestor de bases de datos", urlImagen: imgProy11 },
    { titulo: "Tecnología 9", descripcion: "Gestor de base de datos", urlImagen: imgProy12 },
    { titulo: "Tecnología 10", descripcion: "gestor de base de datos", urlImagen: imgProy13 },
    //{ titulo: "Pregunta 14", descripcion: "Inclusión en cursos del Tecnológico", urlImagen: imgProy14 },
  ];

  return (
    <section className="project" id="projects">
      <Container fluid>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) => {
                if (isVisible) console.log("Sección Encuestas visible en pantalla.");
                return (
                <div className={isVisible ? "animate__animated animate__fadeIn": ""}>
                  <h2>Por qué soy la mejor opción?</h2>
                  <p className="project-description">
                    Mi perfil combina la energía y disposición de un recién egresado con una fuerte pasión por crear soluciones eficientes y creativas. Destaco por mi compromiso, responsabilidad y capacidad para adaptarme rápidamente a nuevos entornos, siempre buscando aprender y mejorar. Mi formación técnica respalda mi trabajo, pero son mi entusiasmo, curiosidad y mentalidad proactiva los que realmente impulsan resultados, aportando frescura, dedicación y una visión innovadora que puede convertirse en un valor real para su equipo.A continuación se presentan los resultados estadísticos obtenidos de la encuesta realizada a la comunidad estudiantil y docente.
                  </p>
                  <h2>Tecnologías de las cuales dispongo conocimientos:</h2>
                  <Tab.Container id="projects-tabs" defaultActiveKey="primera">
                    <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                      <Nav.Item>
                        <Nav.Link eventKey="primera" onClick={()=>console.log("Mostrando Sección 1")}>Primera sección</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="segunda" onClick={()=>console.log("Mostrando Sección 2")}>Segunda sección</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="tercera" onClick={()=>console.log("Mostrando Sección 3")}>Tercera sección</Nav.Link>
                      </Nav.Item>
                    </Nav>
                    <Tab.Content id="slideInUp" className={isVisible ? "animate__animated animate__slideInUp" : ""}>
                      
                      <Tab.Pane eventKey="primera">
                        <Row>
                          {preguntasSeccion1.map((pregunta, indice) => (
                            <TarjetaPregunta key={indice} {...pregunta} />
                          ))}
                        </Row>
                      </Tab.Pane>
                      
                      <Tab.Pane eventKey="segunda">
                        <Row>
                          {preguntasSeccion2.map((pregunta, indice) => (
                            <TarjetaPregunta key={indice} {...pregunta} />
                          ))}
                        </Row>
                      </Tab.Pane>
                      
                      <Tab.Pane eventKey="tercera">
                        <Row>
                          {preguntasSeccion3.map((pregunta, indice) => (
                            <TarjetaPregunta key={indice} {...pregunta} />
                          ))}
                        </Row>
                      </Tab.Pane>

                    </Tab.Content>
                  </Tab.Container>
                </div>
              )}}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorFondo2} alt="fondo decorativo" />
    </section>
  )
}