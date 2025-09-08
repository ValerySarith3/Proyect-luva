import React, { useState, useEffect } from 'react';
import "../Styles/Cart.css";

const Cart = () => {
    const [productos, setProductos] = useState([]);

  return (
    <div className="cart-container">
      <h2 className="cart-title">Carrito</h2>

      <div className="cart-table">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Producto</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
              {productos.length === 0 ? (
                <tr>
                  <td colSpan="3" className="py-6 text-gray-400 italic">
                   Tu carrito esta vacio
                  </td>
                </tr>
              ) : (
                productos.map((producto, index) => (
                  <tr key={index} className="hover:bg-pink-50 transition duration-200">
                    <td className="px-6 py-4 flex items-center justify-center gap-2 text-gray-700">
                      <i className="bi bi-heart-fill text-pink-400"></i>
                      <span>{producto.nombre}</span>
                    </td>
                    <td className="px-6 py-4 text-green-600 font-semibold">{producto.precio}</td>
                    <td
                      className={`px-6 py-4 font-semibold ${
                        producto.estado === 'Disponible' ? 'text-green-500' : 'text-red-400'
                      }`}
                    >
                      {producto.estado}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      <div className="cart-actions">
        <div className="coupon">
          <input type="text" placeholder="Código de cupón" />
          <button className="apply-btn">Aplicar cupón</button>
        </div>
        <button className="update-btn" disabled>Actualizar carrito</button>
      </div>

      <div className="cart-summary">
        <h3>Totales del carrito</h3>
        <div className="summary-item">
          <span>Subtotal</span>
          <span className="price">$37.000</span>
        </div>
        <div className="summary-item">
          <span>Envío</span>
          <div>
            <p>Tarifa Fija: <span className="price bold">$13.000</span></p>
            <p>Enviar a <span className="bold">Antioquia</span>.</p>
            <button className="change-address">Cambiar dirección</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;