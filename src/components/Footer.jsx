import './Footer.css';

/**
 * Pie de página provisional para el proyecto universitario Closet Virtual.
 */
function Footer() {
  return (
    <footer className="footer-contenedor">
      <div className="footer-contenido">
        <p className="footer-marca">
          Closet <span className="footer-script">Virtual</span>
        </p>
        <p className="footer-descripcion">
          Organizador editorial de guardarropa y combinaciones — Proyecto universitario
          (versión provisional).
        </p>
        <p className="footer-nota">
          © {new Date().getFullYear()} Closet Virtual · Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
