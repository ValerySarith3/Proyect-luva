import React from "react";
import "./Stylescomp/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h3 className="footer-title">Luva</h3>
          <div className="footer-icons">
            <i className="bi bi-facebook"></i>
            <i className="bi bi-instagram"></i>
            <i className="bi bi-Tik Tok"></i>
          </div>
        </div>

        <div className="footer-col">
          <h4>Conócenos</h4>
          <ul>
            <li>¿Quiénes somos?</li>
            <li>Preguntas frecuentes</li>
            <li>¿Que vendemos?</li>
            <br/>
            <li><strong>Horario de atención</strong></li>
            <li>Lunes a Viernes: 09:00 am - 6:00 pm</li>
            <li>Sábados: 08:00 am - 12:00 pm</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Políticas</h4>
          <ul>
            <li>Cambios y devoluciones</li>
            <li>Términos y Condiciones</li>
            <li>Política de Domicilios</li>
            <li>Privacidad</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Atención al cliente</h4>
          <ul>
            
            <li>📞 Mayorista: <strong>322 8261286</strong></li>
            <li>📞 Minorista: <strong>311 8482726</strong></li>
            <li>📧 Email: <strong>luvaoficial@gmail.com</strong></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Luva  . Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;
