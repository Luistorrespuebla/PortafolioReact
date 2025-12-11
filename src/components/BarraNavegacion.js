import { useState, useEffect } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import logo from '../assets/img/Gemini_Generated_Image_88k0gm88k0gm88k0.png';
import iconoNav2 from '../assets/img/nav-icon2.svg';
import iconoNav3 from '../assets/img/nav-icon3.svg';
import { HashLink } from 'react-router-hash-link';

console.log("[Modulo] Cargando BarraNavegacion.js");

export const BarraNavegacion = () => {
  console.log("--> Renderizando <BarraNavegacion />");
  
  const [enlaceActivo, setEnlaceActivo] = useState('inicio');
  const [desplazado, setDesplazado] = useState(false);

  useEffect(() => {
    console.log("--> useEffect de BarraNavegacion activo");
    const alDesplazar = () => {
      if (window.scrollY > 50) {
        setDesplazado(true);
      } else {
        setDesplazado(false);
      }
    }
    window.addEventListener("scroll", alDesplazar);
    return () => window.removeEventListener("scroll", alDesplazar);
  }, [])

  return (
      <Navbar expand="md" className={desplazado ? "scrolled" : ""}>
        <Container>
          <Navbar.Brand href="/">
            <img src={logo} alt="Logo" style={{ width: "150px", height: "auto" }} />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav">
            <span className="navbar-toggler-icon"></span>
          </Navbar.Toggle>
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#home">Inicio</Nav.Link>
              <Nav.Link href="#projects">Estadísticas</Nav.Link>
              <Nav.Link href="#skills">Conclusión</Nav.Link>
            </Nav>
            <span className="navbar-text">
              <div className="social-icon">
                <a href="https://www.facebook.com/?locale=es_LA"><img src={iconoNav2} alt="" /></a>
                <a href="https://www.instagram.com/"><img src={iconoNav3} alt="" /></a>
              </div>
              <HashLink to='#connect'>
                <button className="vvd"><span>Contactame</span></button>
              </HashLink>
            </span>
          </Navbar.Collapse>
        </Container>
      </Navbar>
  )
}