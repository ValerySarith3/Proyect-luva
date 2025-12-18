import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { Heart } from "lucide-react";
import "../App.css";

const Favorites = () => {
  const { favorites, products, addToCart, toggleFavorite } = useContext(ShopContext);

  const favoriteProducts = products.filter(p => favorites.includes(p.id));

  if (favoriteProducts.length === 0) {
    return (
      <div className="cart-page" style={{ textAlign: 'center' }}>
        <h1>No tienes favoritos aún</h1>
      </div>
    )
  }

  return (
    <div>
      <div className="products-container">
        <h2 className="section-title">Mis Favoritos</h2>
        <div className="products-grid">
          {favoriteProducts.map((product) => {
            return (
              <div key={product.id} className="product-card">
                <img src={product.imagen || "https://via.placeholder.com/300"} alt={product.nombre} className="product-image" />
                <div className="product-info">
                  <h3 className="product-title">{product.nombre}</h3>
                  <p className="product-price">${product.precio}</p>
                  <div className="product-actions">
                    <button className="btn-icon btn-add" onClick={() => addToCart(product.id)}>
                      Agregar
                    </button>
                    <button
                      className="btn-icon"
                      onClick={() => toggleFavorite(product.id)}
                      style={{ background: '#ef4444' }}
                    >
                      <Heart size={20} fill={"white"} />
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

export default Favorites;
