import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import imagenCabecera from "../assets/img/header-img.svg";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Portada = () => {
  const [numeroCiclo, setNumeroCiclo] = useState(0);
  const [estaBorrando, setEstaBorrando] = useState(false);
  const [texto, setTexto] = useState('');
  const [delta, setDelta] = useState(300 - Math.random() * 100);
  const aRotar = [ "Concientización", "Asimilación", "Mejora continua." ];
  const periodo = 2000;

  useEffect(() => {
    const marcarTiempo = () => {
      let i = numeroCiclo % aRotar.length;
      let textoCompleto = aRotar[i];
      let textoActualizado = estaBorrando ? textoCompleto.substring(0, texto.length - 1) : textoCompleto.substring(0, texto.length + 1);
  
      setTexto(textoActualizado);
  
      if (estaBorrando) {
        setDelta(deltaPrevio => deltaPrevio / 2);
      }
  
      if (!estaBorrando && textoActualizado === textoCompleto) {
        setEstaBorrando(true);
        setDelta(periodo);
      } else if (estaBorrando && textoActualizado === '') {
        setEstaBorrando(false);
        setNumeroCiclo(prevCiclo => prevCiclo + 1);
        setDelta(500);
        console.log("Ciclo de texto completado, reiniciando...");
      }
    };

    let temporizador = setInterval(() => {
      marcarTiempo();
    }, delta);

    return () => { clearInterval(temporizador) };
  }, [texto, delta, estaBorrando, numeroCiclo]);

  return (
    <section className="banner" id="home">
      <Container>
        <Row className="aligh-items-center">
          <Col xs={12} md={6} xl={7}>
            <TrackVisibility>
              {({ isVisible }) => {
                if(isVisible) console.log("Portada visible, activando animaciones.");
                return (
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <span className="tagline">Luis Torres Puebla.</span>
                  <h2>
                    {`Soluciones que inspiran:`}{" "}
                    <span 
                      className="txt-rotate" 
                      data-period="1000" 
                      data-rotate='[ "Concientización", "Asimilación", "Mejora continua." ]'
                    >
                      <span className="wrap">{texto}</span>
                    </span>
                  </h2>
                  <br></br>
                  <p style={{ textAlign: 'justify', fontSize: '1.15rem' }}>
                    Bienvenido a mi portafolio profesional.

Mi nombre es Luis Torres Puebla, Ingeniero en Sistemas Computacionales egresado del Tecnológico Nacional de México, Campus Milpa Alta II.

Este espacio es una recopilación de mi trayectoria académica y técnica, donde busco demostrar no solo mis conocimientos teóricos, sino mi capacidad para transformarlos en soluciones prácticas. A continuación, detallo mi formación complementaria, certificaciones y el nivel de dominio que poseo en diversas tecnologías clave para el desarrollo de software. Estoy listo para iniciar mi carrera profesional aportando valor, innovación y compromiso.
                  </p>
                </div>
              )}}
            </TrackVisibility>
          </Col>
          <Col xs={12} md={6} xl={5}>
            <TrackVisibility>
              {({ isVisible }) =>
                <div className={isVisible ? "animate__animated animate__zoomIn" : ""}>
                  <img src={imagenCabecera} alt="Imagen Cabecera"/>
                </div>
              }
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  )
}