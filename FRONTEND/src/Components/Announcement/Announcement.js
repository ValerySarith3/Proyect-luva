import React, { useState, useEffect } from "react";
import "../../App.css";

const announcements = [
    "✨ Envíos GRATIS en compras superiores a $150.000 ✨",
    "🌸 Nueva Colección Rose Gold: ¡Disponible Ahora! 🌸",
    "🎁 Tu regalo en tu primera compra con el código LUVA10 🎁",
    "💄 Labiales Matte: Compra 2 y lleva el 3ro a mitad de precio 💄"
];

const Announcement = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % announcements.length);
        }, 4000); // Cambia cada 4 segundos
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="announcement-bar">
            <p className="announcement-text keyframe-fade-in">
                {announcements[index]}
            </p>
        </div>
    );
};

export default Announcement;
