import { useState, useEffect } from "react";
import { Col, Row } from "react-bootstrap";

export const Boletin = ({ estado, mensaje, alValidar }) => {
  const [correo, setCorreo] = useState('');

  useEffect(() => {
    if (estado === 'success') limpiarCampos();
  }, [estado])

  const manejarEnvio = (e) => {
    e.preventDefault();
    console.log(`Intentando suscribir correo: ${correo}`);
    correo &&
    correo.indexOf("@") > -1 &&
    alValidar({
      EMAIL: correo
    })
  }

  const limpiarCampos = () => {
    setCorreo('');
  }

  return (
    <Col lg={12}>
      <div className="newsletter-bx wow slideInUp">
        <Row>
          <Col lg={12} className="mt-4">
            <div
              className="recommendations"
              style={{ textAlign: 'justify', fontSize: '1.1rem' }}
            >
              <h2 style={{ fontSize: '2rem' }}>Formación academica adicional:</h2>
              <ul>
                <li><strong>Soporte de Tecnologías de la Información de Google:</strong> Coursera.</li>
                <li><strong>Fundamentos de la ciberseguridad:</strong> Coursera.</li>
                <li><strong>Diplomado “Fundamentos de Full Stack”:</strong> Fundación Carlos Slim.</li>
                <li><strong>Diplomado Técnico en Sistemas Informáticos:</strong> Fundación Carlos Slim.</li>
                <li><strong>Competencias con Python.</strong> Platzi.</li>
                <li><strong>Introducción al Internet de las Cosas (IoT):</strong> Cisco.</li>
              </ul>
            </div>
          </Col>
        </Row>
      </div>
    </Col>
  )
}