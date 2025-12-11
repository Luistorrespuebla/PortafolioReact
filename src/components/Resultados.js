import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import 'react-circular-progressbar/dist/styles.css';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import colorFondo from "../assets/img/color-sharp.png";

const datosResultados = [
  { pregunta: "Tecnología 1", porcentaje: 70, texto: "Python." },
  { pregunta: "Tecnología 2", porcentaje: 80, texto: "JavaScript." },
  { pregunta: "Tecnología 3", porcentaje: 80, texto: "php." },
  { pregunta: "Tecnología 4", porcentaje: 70, texto: "Java." },
  { pregunta: "Tecnología 5", porcentaje: 70, texto: "React" },
  { pregunta: "Tecnología 6", porcentaje: 60, texto: "Laravel." },
  { pregunta: "Tecnología 7", porcentaje: 60, texto: "JSF." },
  { pregunta: "Tecnología 8", porcentaje: 70, texto: "MySQl." },
  { pregunta: "Tecnología 9", porcentaje: 70, texto: "mongoDB." },
  { pregunta: "Tecnología 10", porcentaje: 60, texto: "PostgreSQL." },
  //{ pregunta: "Pregunta 11", porcentaje: 57.1, texto: "de los profesores no la usan como material de apoyo para sus clases" },
  //{ pregunta: "Pregunta 12", porcentaje: 57.1, texto: "de los encuestados considera que la información de la IA es confiable" },
  //{ pregunta: "Pregunta 13", porcentaje: 57.1, texto: "de los encuestados no verifica la información proporcionada por la IA" },
  //{ pregunta: "Pregunta 14", porcentaje: 85.7, texto: "de los encuestados está a favor de que se incluyan cursos en el ITMA II relacionados a la IA" },
];

export const Resultados = () => {
  console.log("Cargando componente Resultados (Gráficas)...");

  const responsivo = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1
    }
  };

  return (
    <section className="skill" id="skills">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="skill-bx wow zoomIn">

              <h2>Porcentajes de conocimientos en relación a las tecnologías mencionadas anteriormente:</h2>
              <br></br>

              <Carousel responsive={responsivo} infinite={true} className="owl-carousel owl-theme skill-slider">
                {datosResultados.map((item, indice) => (
                  <div className="item" key={indice}>
                    <div style={{ width: 150, height: 150, margin: "0 auto" }}>
                      <CircularProgressbar
                        value={item.porcentaje}
                        text={`${item.porcentaje}%`}
                        styles={buildStyles({
                          pathColor: "#00bfff",
                          textColor: "#333",
                          trailColor: "#eee",
                          textSize: "16px"
                        })}
                      />
                    </div>
                    <h5 style={{ marginTop: '15px' }}>
                      {item.pregunta}: {item.texto}
                    </h5>
                  </div>
                ))}
              </Carousel>
              <h2>Algunos de los proyectos realizados al día de hoy:</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px' }}>
                  <a 
                    href="https://tester@noveno.codeseiryu.com.mx/luisTorresPuebla-26_11_2025/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ fontSize: '1.15rem', color: '#007BFF', textDecoration: 'underline' }}
                  >
                    Ver Proyecto: Gestor de la Muebleria Juarez.
                  </a>

                  <a 
                    href="https://tester@noveno.codeseiryu.com.mx/luisTorresGame/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ fontSize: '1.15rem', color: '#007BFF', textDecoration: 'underline' }}
                  >
                    Ver Proyecto: Juego de roles.
                  </a>
            </div>
            </div>
          </div>
        </div>
      </div>
      <img className="background-image-left" src={colorFondo} alt="Fondo" />
    </section>
  )
}