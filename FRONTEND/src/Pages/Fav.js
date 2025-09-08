import React, { useState, useEffect } from 'react';
import '.././Styles/Fav.css'
import '../Components/Footer'
const Fav = () => {
  const [productos, setProductos] = useState([]);



  return (
    <div className="min-h-screen flex flex-col bg-pink-50 font-sans">
      <main className="flex-grow container mx-auto px-4 py-10">
        <h2 className="text-4xl font-extrabold mb-8 text-pink-500 flex items-center gap-3">
         Mi lista de favoritos
        </h2>
        <div className="bg-white rounded-xl shadow-lg overflow-x-auto border border-pink-100">
          <table className="min-w-full text-center border-collapse">
            <thead className="bg-pink-100 text-pink-700">
            </thead>
            <tbody>
              {productos.length === 0 ? (
                <tr>
                  <td colSpan="3" className="py-6 text-gray-400 italic">
                    No se han añadido productos a la lista de deseos 🌸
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
      </main>
       
    </div>
  );
};

export default Fav;
