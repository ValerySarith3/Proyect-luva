import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Mail, Phone, Eye, EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../App.css';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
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
    if (!formData.fullName.trim()) newErrors.fullName = 'El nombre es requerido';
    if (!formData.email) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }
    if (!formData.phone) newErrors.phone = 'El teléfono es requerido';
    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Mínimo 6 caracteres';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/api/usuarios/registro/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre_completo: formData.fullName,
          correo_electronico: formData.email,
          telefono: formData.phone,
          contrasena: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Registro exitoso! Redirigiendo...');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        toast.error(data.error || 'Error al registrarse');
      }
    } catch (error) {
      toast.error('Error de conexión');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login"> {/* Reutilizando estilos de login para consistencia */}
      <form onSubmit={handleSubmit} className="login-form">
        <h3 style={{ textAlign: 'center', marginBottom: '1rem' }}>REGISTRO</h3>

        <div className="input-group">
          <User size={20} style={{ marginRight: '8px' }} />
          <input
            type="text"
            name="fullName"
            placeholder="Nombre Completo"
            value={formData.fullName}
            onChange={handleChange}
            className={errors.fullName ? 'error' : ''}
          />
        </div>
        {errors.fullName && <div className="error-message">{errors.fullName}</div>}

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
          <Phone size={20} style={{ marginRight: '8px' }} />
          <input
            type="tel"
            name="phone"
            placeholder="Teléfono"
            value={formData.phone}
            onChange={handleChange}
            className={errors.phone ? 'error' : ''}
          />
        </div>
        {errors.phone && <div className="error-message">{errors.phone}</div>}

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

        <div className="input-group">
          <Lock size={20} style={{ marginRight: '8px' }} />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirmar Contraseña"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={errors.confirmPassword ? 'error' : ''}
          />
        </div>
        {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}

        <div className="center-button-container">
          <button type="submit" className="button" disabled={isLoading}>
            {isLoading ? 'Registrando...' : 'Registrarse'}
          </button>
        </div>

        <p style={{ marginTop: '1rem', textAlign: 'center' }}>
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" style={{ color: '#6366f1', fontWeight: 'bold' }}>
            Inicia sesión
          </Link>
        </p>
      </form>
      <ToastContainer />
    </div>
  );
};

export default Register;
