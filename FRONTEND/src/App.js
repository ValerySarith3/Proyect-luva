import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

const App = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }
    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/api/usuarios/login/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          correo_electronico: formData.email,
          contrasena: formData.password
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Inicio de sesión exitoso");
        navigate('/Dashboard'); // <-- redirección aquí
      } else {
        toast.error(data.error || "Error al iniciar sesión");
      }
    } catch (error) {
      toast.error("Error de red");
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login">
      <form onSubmit={handleSubmit} className="login-form">
        <h3 style={{ textAlign: 'center', marginBottom: '1rem' }}>INICIAR SESIÓN </h3>

        <div className="input-group">
          <Mail size={20} style={{ marginRight: '8px' }} />
          <input
            type="email"
            name="email"
            placeholder="Correo electrónico"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
          />
        </div>
        {errors.email && <div className="error-message">{errors.email}</div>}

        <div className="input-group">
          <Lock size={20} style={{ marginRight: '8px' }} />
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
            className={errors.password ? 'error' : ''}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="toggle-visibility"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {errors.password && <div className="error-message">{errors.password}</div>}

        <div className="center-button-container">
          <button type="submit" className="button" disabled={isLoading}>
            {isLoading ? 'Cargando...' : 'Entrar'}
          </button>
        </div>

        <p style={{ marginTop: '1rem', textAlign: 'center' }}>
          ¿No tienes cuenta?{' '}
          <Link to="/register" style={{ color: '#6366f1', fontWeight: 'bold' }}>
            Regístrate aquí
          </Link>
        </p>
      </form>
      <ToastContainer />
    </div>
  );
};

export default App;
