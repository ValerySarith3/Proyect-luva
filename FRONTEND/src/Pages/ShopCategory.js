import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { useParams, Link } from "react-router-dom";
import { Heart } from "lucide-react";
import "../App.css";

// Mapeo de banners/descripciones por categoría
const categoryDetails = {
    labios: {
        title: "Labios Irresistibles",
        description: "Colores intensos y texturas confortables para cada ocasión.",
        bannerColor: "linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)"
    },
    ojos: {
        title: "La Magia en tu Mirada",
        description: "Sombras, delineadores y máscaras para destacar tus ojos.",
        bannerColor: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)"
    },
    skincare: {
        title: "Piel Radiante",
        description: "El cuidado diario que tu piel merece con ingredientes premium.",
        bannerColor: "linear-gradient(120deg, #e0c3fc 0%, #8ec5fc 100%)"
    },
    cabello: {
        title: "Cabello de Ensueño",
        description: "Brillo, fuerza y vitalidad desde la raíz.",
        bannerColor: "linear-gradient(120deg, #f093fb 0%, #f5576c 100%)"
    },
    default: {
        title: "Colección Exclusiva",
        description: "Descubre nuestros productos seleccionados para ti.",
        bannerColor: "linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%)"
    }
};

const ShopCategory = () => {
    const { products, addToCart, toggleFavorite, favorites } = useContext(ShopContext);
    const { category } = useParams();

    // Configuración visual basada en la categoría
    const catConfig = categoryDetails[category.toLowerCase()] || categoryDetails.default;
    const displayTitle = categoryDetails[category.toLowerCase()] ? catConfig.title : category;

    // Filtrar productos
    const filteredProducts = products.filter(product => {
        return product.categoria && product.categoria.toLowerCase() === category.toLowerCase();
    });

    return (
        <div className="shop-category-page fade-in-up">

            {/* HER HERO SECTION */}
            <div className="category-hero" style={{ background: catConfig.bannerColor }}>
                <div className="hero-content">
                    <div className="breadcrumbs">
                        <Link to="/">Inicio</Link> / <span>{category}</span>
                    </div>
                    <h1 className="hero-title">{displayTitle}</h1>
                    <p className="hero-desc">{catConfig.description}</p>
                </div>
            </div>

            <div className="category-container">
                <div className="toolbar">
                    <span>Mostrando {filteredProducts.length} productos</span>
                    <div className="sort-option">Ordenar por: <strong>Destacados</strong></div>
                </div>

                {filteredProducts.length === 0 ? (
                    <div className="empty-state">
                        <h2>Próximamente en esta colección</h2>
                        <p>Estamos curando los mejores productos para ti.</p>
                        <Link to="/" className="btn-hero" style={{ marginTop: '1rem', display: 'inline-block' }}>Volver al Inicio</Link>
                    </div>
                ) : (
                    <div className="products-grid">
                        {filteredProducts.map((product, index) => {
                            const isFav = favorites.includes(product.id);
                            // Staggered animation delay
                            const animStyle = { animationDelay: `${index * 0.1}s` };

                            return (
                                <div key={product.id} className="product-card fade-in-up" style={animStyle}>
                                    <div className="image-container">
                                        <img
                                            src={product.imagen || "https://via.placeholder.com/300"}
                                            alt={product.nombre}
                                            className="product-image"
                                        />
                                        <button
                                            className={`btn-fav ${isFav ? 'active' : ''}`}
                                            onClick={() => toggleFavorite(product.id)}
                                        >
                                            <Heart size={20} fill={isFav ? "white" : "none"} />
                                        </button>

                                        {/* Quick Add Overlay on Hover (CSS handled) */}
                                        <div className="quick-add-overlay" onClick={() => addToCart(product.id)}>
                                            + Agregar Rápido
                                        </div>
                                    </div>

                                    <div className="product-info">
                                        <h3 className="product-title">{product.nombre}</h3>
                                        <div className="price-row">
                                            <p className="product-price">
                                                {new Intl.NumberFormat('es-CO', {
                                                    style: 'currency',
                                                    currency: 'COP',
                                                    minimumFractionDigits: 0
                                                }).format(product.precio)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ShopCategory;
