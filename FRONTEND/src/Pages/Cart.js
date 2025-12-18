import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { Trash2 } from "lucide-react";
import "../App.css";

const Cart = () => {
  const { cartItems, products, removeFromCart, updateCartItemCount, getTotalCartAmount } = useContext(ShopContext);
  const totalAmount = getTotalCartAmount();

  if (totalAmount === 0) {
    return (
      <div className="cart-page" style={{ textAlign: 'center' }}>
        <h1>Tu carrito está vacío</h1>
      </div>
    )
  }

  return (
    <div className="cart-page">
      {/* Replaced Title with a cleaner look inside the grid? or keep it outside. Let's keep outside but cleaner */}
      <div className="cart-grid">

        {/* Left Column: Items */}
        <div className="cart-items">
          <h2 style={{ marginBottom: '1rem', color: 'var(--secondary)' }}>Tu Bolsa de Compras ({cartItems.reduce((acc, i) => acc + i.quantity, 0)} artículos)</h2>

          {products.map((product) => {
            const cartItem = cartItems.find((item) => item.id === product.id);
            if (cartItem && cartItem.quantity > 0) {
              return (
                <div key={product.id} className="cart-item">
                  <img src={product.imagen} alt={product.nombre} />
                  <div className="cart-details">
                    <h3>{product.nombre}</h3>
                    <p>{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(product.precio)}</p>
                  </div>
                  <div className="cart-controls">
                    <button className="btn-icon small" onClick={() => updateCartItemCount(cartItem.quantity - 1, product.id)}>-</button>
                    <input
                      value={cartItem.quantity}
                      onChange={(e) => updateCartItemCount(Number(e.target.value), product.id)}
                      className="count-input"
                    />
                    <button className="btn-icon small" onClick={() => updateCartItemCount(cartItem.quantity + 1, product.id)}>+</button>
                  </div>
                  <button className="btn-icon" style={{ background: '#FECACA', color: '#EF4444', border: 'none' }} onClick={() => removeFromCart(product.id)}>
                    <Trash2 size={18} />
                  </button>
                </div>
              );
            }
            return null;
          })}
        </div>

        {/* Right Column: Summary */}
        <div className="cart-summary">
          <h2>Resumen del Pedido</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(totalAmount)}</span>
          </div>
          <div className="summary-row">
            <span>Envío</span>
            <span>Gratis</span>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(totalAmount)}</span>
          </div>
          <button className="btn-checkout">Checkout Seguro</button>
        </div>

      </div>
    </div>
  );
};

export default Cart;