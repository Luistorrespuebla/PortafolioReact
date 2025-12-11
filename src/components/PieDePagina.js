import { Container, Row, Col } from "react-bootstrap";
import { FormularioMailchimp } from "./FormularioMailchimp";
import logo from "../assets/img/Logo-TecNM.png";
import iconoNav2 from "../assets/img/nav-icon2.svg";
import iconoNav3 from "../assets/img/nav-icon3.svg";

export const PieDePagina = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center">
          <FormularioMailchimp />
          <Col size={12} sm={6}>
            <img src={logo} alt="Logo" style={{ width: "300px", height: "auto" }} />
          </Col>
          <Col size={12} sm={6} className="text-center text-sm-end">
            <div className="social-icon">
              <a href="https://www.facebook.com/?locale=es_LA"><img src={iconoNav2} alt="Facebook" /></a>
              <a href="https://www.instagram.com/"><img src={iconoNav3} alt="TecNM" /></a>
            </div>
            <p>Todo gran cambio comienza con una elección acertada, contactame y compruebalo.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}