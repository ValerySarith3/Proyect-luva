import React from "react";
import "../../App.css";

const Footer = () => {
    return (
        <footer className="footer-container">
            <div className="footer-content">
                <div className="footer-section brand">
                    <h2 className="logo" style={{ color: 'white', marginBottom: '1rem' }}>LUVA</h2>
                    <p>Redefiniendo el cuidado personal con elegancia y tecnología.</p>
                </div>

                <div className="footer-section">
                    <h4>Explorar</h4>
                    <ul>
                        <li><a href="/categoria/labios">Labios</a></li>
                        <li><a href="/categoria/ojos">Ojos</a></li>
                        <li><a href="/categoria/skincare">Skincare</a></li>
                        <li><a href="/kits">Kits</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Ayuda</h4>
                    <ul>
                        <li><a href="#">Envíos y Devoluciones</a></li>
                        <li><a href="#">Preguntas Frecuentes</a></li>
                        <li><a href="#">Contáctanos</a></li>
                        <li><a href="#">Rastrea tu pedido</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Newsletter</h4>
                    <p>Suscríbete para recibir ofertas exclusivas.</p>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Tu correo electrónico" />
                        <button>Suscribir</button>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} LUVA Beauty. Todos los derechos reservados.</p>
            </div>
        </footer>
    );
};

export default Footer;
