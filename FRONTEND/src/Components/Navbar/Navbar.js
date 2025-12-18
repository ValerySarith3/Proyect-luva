import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart } from "lucide-react";
import { ShopContext } from "../../Context/ShopContext";
import "../../App.css";

export const Navbar = () => {
    const { cartItems, favorites } = useContext(ShopContext);

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const favCount = favorites.length;

    return (
        <div className="navbar">
            <Link to="/" className="logo">
                LUVA
            </Link>
            <div className="nav-links">
                <Link to="/" className="nav-link">Inicio</Link>

                <div className="dropdown">
                    <span className="nav-link dropdown-toggle">Maquillaje</span>
                    <div className="dropdown-content">
                        <Link to="/categoria/labios">Labios</Link>
                        <Link to="/categoria/ojos">Ojos</Link>
                        <Link to="/categoria/rostro">Rostro</Link>
                    </div>
                </div>

                <div className="dropdown">
                    <span className="nav-link dropdown-toggle">Skincare</span>
                    <div className="dropdown-content">
                        <Link to="/categoria/serums">Serums</Link>
                        <Link to="/categoria/cremas">Cremas</Link>
                        <Link to="/categoria/mascarillas">Mascarillas</Link>
                    </div>
                </div>

                <div className="dropdown">
                    <span className="nav-link dropdown-toggle">Cabello</span>
                    <div className="dropdown-content">
                        <Link to="/categoria/shampoo">Shampoo</Link>
                        <Link to="/categoria/tratamientos">Tratamientos</Link>
                    </div>
                </div>

                <Link to="/kits" className="nav-link">Kits</Link>
            </div>
            <div className="nav-icons">
                <Link to="/favorites" className="icon-wrapper">
                    <Heart size={24} />
                    {favCount > 0 && <span className="badge">{favCount}</span>}
                </Link>
                <Link to="/cart" className="icon-wrapper">
                    <ShoppingCart size={24} />
                    {cartCount > 0 && <span className="badge">{cartCount}</span>}
                </Link>
                {/* Login oculto para experiencia Guest Checkout
                <Link to="/login" className="icon-wrapper">
                    <User size={24} />
                </Link> 
                */}
            </div>
        </div>
    );
};
