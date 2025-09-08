// src/Components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { User, Search } from 'lucide-react';
import logo from '../Assets/logo.png';
import '../Styles/Home.css';

const Navbar = () => (
  <header className="header">
    <div className="logo-nav-container">
      <div className="logo">
        <Link to="/Home"><img src={logo} alt="Logo" className="logo" /></Link>
      </div>
      <nav className="nav">
        {/* Menú dropdown como lo tienes */}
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
      <form className="search-form">
        <input className="search-input" type="search" placeholder="Buscar" />
        <Search className="search-icon" />
      </form>
      <div className="user-icon-container"><Link to="/Fav"><i className="bi bi-heart-fill user-icon"></i></Link></div>
      <div className="user-icon-container"><Link to="/Cart"><i className="bi bi-cart-fill user-icon"></i></Link></div>
      <div className="user-icon-container">
        <Link to="/login"><User className="user-icon" /></Link>
      </div>
    </div>
  </header>
);

export default Navbar;
