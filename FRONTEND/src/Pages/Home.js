import React, { useContext, useState, useEffect } from "react";
import { ShopContext } from "../Context/ShopContext";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import "../App.css";

import banner1 from '../Assets/banner1.png';
import banner2 from '../Assets/banner2.png';

// Imágenes para el carrusel
const sliderImages = [
  {
    src: banner1,
    title: "Elegancia Etérea",
    subtitle: "Descubre nuestra nueva colección Rose Gold.",
    btn: "Ver Colección"
  },
  {
    src: banner2,
    title: "Dewy Bloom Skincare",
    subtitle: "Hidratación profunda para una piel radiante.",
    btn: "Comprar Ahora"
  }
];

const Home = () => {
  const { products, addToCart, toggleFavorite, favorites } = useContext(ShopContext);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Carousel Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 6000); // 6 segundos para mejor lectura
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? sliderImages.length - 1 : prev - 1));

  return (
    <div className="home-container">
      {/* CAROUSEL SECTION */}
      <div className="carousel">
        <div
          className="carousel-inner"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {sliderImages.map((slide, index) => (
            <div key={index} className="carousel-slide">
              <img src={slide.src} alt={`Slide ${index + 1}`} />
              <div className="carousel-caption">
                <h1>{slide.title}</h1>
                <p>{slide.subtitle}</p>
                <a href="#shop" className="btn-hero">{slide.btn}</a>
              </div>
            </div>
          ))}
        </div>

        <button className="carousel-control prev" onClick={prevSlide}>
          <ChevronLeft size={32} />
        </button>
        <button className="carousel-control next" onClick={nextSlide}>
          <ChevronRight size={32} />
        </button>
      </div>

      {/* PRODUCTS SECTION */}
      <div id="shop" className="products-container">
        <h2 className="section-title">Nuevos Lanzamientos 🌸</h2>
        <div className="products-grid">
          {products.map((product, index) => {
            const isFav = favorites.includes(product.id);
            return (
              <div key={product.id} className="product-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="image-container">
                  <img src={product.imagen || "https://via.placeholder.com/300"} alt={product.nombre} className="product-image" />
                  <button
                    className={`btn-fav ${isFav ? 'active' : ''}`}
                    onClick={() => toggleFavorite(product.id)}
                  >
                    <Heart size={20} fill={isFav ? "white" : "none"} />
                  </button>
                </div>

                <div className="product-info">
                  <h3 className="product-title">{product.nombre}</h3>
                  <p className="product-description">{product.descripcion}</p>
                  <div className="price-row">
                    <p className="product-price">
                      {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(product.precio)}
                    </p>
                    <button className="btn-add" onClick={() => addToCart(product.id)}>
                      Añadir al Carrito
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Home;