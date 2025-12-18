import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import App from './App'; // Login
import Fav from './Pages/Fav.js';
import Home from './Pages/Home.js';
import Register from './Pages/Register.js';
import Layout from './Components/Layout.js';
import reportWebVitals from './reportWebVitals';
import Cart from './Pages/Cart.js'
import ShopCategory from './Pages/ShopCategory.js';
import { ShopContextProvider } from './Context/ShopContext';

// Aquí van tus nuevas páginas si las tienes
// import Favoritos from './Pages/Favoritos';
// import Carrito from './Pages/Carrito';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ShopContextProvider>
      <Router>
        <Routes>

          {/* Rutas que comparten el navbar */}
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Fav />} />
            <Route path="/Cart" element={<Cart />} />
            <Route path="/categoria/:category" element={<ShopCategory />} />
          </Route>

          {/* Rutas sin navbar */}
          <Route path="/login" element={<App />} />
          <Route path="/register" element={<Register />} />

          {/* Redirección para rutas no encontradas */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ShopContextProvider>
  </React.StrictMode>
);

reportWebVitals();
