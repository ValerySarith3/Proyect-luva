import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../Styles/Home.css'; 
import skin from '../Assets/skin.png';

const Home = () => {

  const [activeIndex, setActiveIndex] = useState(0);
  

  const carouselTexts = [
    {
      title: "Cuidado Natural para tu Piel",
      subtitle: "Descubre nuestra línea de productos orgánicos",
      btnText: "Explorar",
      btnClass: "btn-pink"
    },
    {
      title: "Ingredientes de Origen Natural",
      subtitle: "Formulados para todo tipo de piel",
      btnText: "Conoce más",
      btnClass: "btn-mint"
    },
    {
      title: "Regístrate y Obtén Beneficios",
      subtitle: "15% de descuento en tu primera compra",
      btnText: "Registrarse",
      btnClass: "btn-lavender"
    }
  ];


  useEffect(() => {
    const carousel = document.getElementById('carouselExampleIndicators');
    const updateIndex = () => {
      const activeSlide = carousel.querySelector('.carousel-item.active');
      const index = Array.from(carousel.querySelectorAll('.carousel-item')).indexOf(activeSlide);
      setActiveIndex(index);
    };
    
    carousel.addEventListener('slid.bs.carousel', updateIndex);
    return () => {
      carousel.removeEventListener('slid.bs.carousel', updateIndex);
    };
  }, []);

  return (
    <div className="min-vh-100 w-100 overflow-hidden bg-light">
      <header className="header">
      </header>

      <div id="carouselExampleIndicators" className="carousel slide w-100" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>

        <div className="carousel-inner">
          {/* Slide 1 */}
          <div className="carousel-item active">
            <img
              src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
              className="carousel-img"
              alt="Productos de skincare en tonos pastel"
            />
            <div className="carousel-caption d-none d-md-block">
              <h2 className="display-5 fw-bold">{carouselTexts[0].title}</h2>
              <p className="fs-5">{carouselTexts[0].subtitle}</p>
              <button className={`btn ${carouselTexts[0].btnClass} rounded-pill px-4`}>
                {carouselTexts[0].btnText}
              </button>
            </div>
          </div>
          
          {/* Slide 2 */}
          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
              className="carousel-img"
              alt="Ingredientes naturales para skincare"
            />
            <div className="carousel-caption d-none d-md-block">
              <h2 className="display-5 fw-bold">{carouselTexts[1].title}</h2>
              <p className="fs-5">{carouselTexts[1].subtitle}</p>
              <button className={`btn ${carouselTexts[1].btnClass} rounded-pill px-4`}>
                {carouselTexts[1].btnText}
              </button>
            </div>
          </div>
          
          {/* Slide 3 */}
          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
              className="carousel-img"
              alt="Maquillaje y productos de belleza"
            />
            <div className="carousel-caption d-none d-md-block">
              <h2 className="display-5 fw-bold">{carouselTexts[2].title}</h2>
              <p className="fs-5">{carouselTexts[2].subtitle}</p>
              <button className={`btn ${carouselTexts[2].btnClass} rounded-pill px-4`}>
                {carouselTexts[2].btnText}
              </button>
            </div>
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Anterior</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Siguiente</span>
        </button>
      </div>

      <div className="p-4 text-center">
        <Link
          to="/dashboard"
          className="btn btn-outline-secondary px-4 py-2 rounded-pill"
        >
          Ver Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Home;