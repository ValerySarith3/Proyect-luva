import React from 'react';
import { Link } from 'react-router-dom';
import { User, Search } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css'; // ✅ Importante para usar los íconos
import logo from '.././Assets/logo.png';
import '.././Styles/Home.css';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-100">
      <header className="header">
        <div className="logo-nav-container">
          <div className="logo">
            <img src={logo} alt="Logo" className="logo" />
          </div>

          <nav className="nav">
            <div className="dropdown">
              <button className="dropbtn">Maquillaje</button>
              <div className="dropdown-content">
                <Link to="#">Opción 1</Link>
                <Link to="#">Opción 2</Link>
                <Link to="#">Opción 3</Link>
              </div>
            </div>
            <div className="dropdown">
              <button className="dropbtn">Skincare</button>
              <div className="dropdown-content">
                <Link to="#">Opción 1</Link>
                <Link to="#">Opción 2</Link>
                <Link to="#">Opción 3</Link>
              </div>
            </div>
            <div className="dropdown">
              <button className="dropbtn">Accesorio</button>
              <div className="dropdown-content">
                <Link to="#">Opción 1</Link>
                <Link to="#">Opción 2</Link>
                <Link to="#">Opción 3</Link>
              </div>
            </div>
            <div className="dropdown">
              <button className="dropbtn">Cabello</button>
              <div className="dropdown-content">
                <Link to="#">Opción 1</Link>
                <Link to="#">Opción 2</Link>
                <Link to="#">Opción 3</Link>
              </div>
            </div>
            <div className="dropdown">
              <button className="dropbtn">Kits</button>
              <div className="dropdown-content">
                <Link to="#">Opción 1</Link>
                <Link to="#">Opción 2</Link>
                <Link to="#">Opción 3</Link>
              </div>
            </div>
          </nav>
        </div>

        <div className="search-user-wrapper">
          <form className="search-form" role="search">
            <input
              className="search-input"
              type="search"
              placeholder="Buscar"
              aria-label="Buscar"
            />
            <Search className="search-icon" />
          </form>

          <div className="user-icon-container">
            <i className="bi bi-heart-fill user-icon"></i>
          </div>
          <div className="user-icon-container">
            <i className="bi bi-cart-fill user-icon"></i>
          </div>
          <div className="user-icon-container">
              <Link to="/login"><User className="user-icon" /></Link>
          </div>
        </div>
      </header>

      <div className="space-y-4 p-6">
        <Link
          to="/dashboard"
          className="block w-full bg-gray-200 text-gray-800 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
        >
          Ver Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Home;
