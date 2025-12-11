import { Container, Row, Col } from "react-bootstrap";
import imagenContacto from "../assets/img/contact-img.svg";
import 'animate.css';
import TrackVisibility from 'react-on-screen';
import { useEffect } from "react";

export const Contacto = () => {
  
  useEffect(() => {
    console.log("Componente Contacto montado (Modo Informativo).");
  }, []);

  return (
    <section className="contact" id="connect">
      <Container>
        <Row className="align-items-center">
          <Col size={12} md={6}>
            <TrackVisibility>
              {({ isVisible }) => {
                if (isVisible) console.log("Animación imagen contacto activada.");
                return (
                  <img className={isVisible ? "animate__animated animate__zoomIn" : ""} src={imagenContacto} alt="Contáctanos"/>
                )
              }}
            </TrackVisibility>
          </Col>
          <Col size={12} md={6}>
            <TrackVisibility>
              {({ isVisible }) => {
                if (isVisible) console.log("Animación texto contacto activada.");
                return (
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <h2>Contactame:</h2>
                  <p className="mb-4">
                    Actualmente he deshabilitado el formulario directo, pero si tienes alguna duda, 
                    comentario o propuesta en relación a mi portafolio, no 
                    dudes en escribirme directamente por correo electrónico.
                  </p>
                  
                  <div style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '20px', borderRadius: '15px' }}>
                    <h4>Correo de Contacto:</h4>
                    <a href="mailto:torrespueblal@gmail.com" 
                       style={{ color: '#fff', textDecoration: 'none', fontSize: '1.25rem', fontWeight: 'bold' }}
                       onClick={() => console.log("Usuario hizo clic en el correo.")}
                    >
                      torrespueblal@gmail.com
                    </a>
                  </div>
                </div>
              )}}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  )
}