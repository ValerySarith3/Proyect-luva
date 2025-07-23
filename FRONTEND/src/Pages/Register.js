import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '.././App.css';

const Register = () => {
  const [formData, setFormData] = useState({
    nombre_completo: '',
    correo_electronico: '',
    telefono: '',
    contrasena: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nombre_completo) newErrors.nombre_completo = 'El nombre completo es requerido';
    if (!formData.correo_electronico) {
      newErrors.correo_electronico = 'El correo es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.correo_electronico)) {
      newErrors.correo_electronico = 'Correo inválido';
    }
    if (!formData.telefono) newErrors.telefono = 'El teléfono es requerido';
    if (!formData.contrasena) {
      newErrors.contrasena = 'La contraseña es requerida';
    } else if (formData.contrasena.length < 6) {
      newErrors.contrasena = 'Debe tener al menos 6 caracteres';
    }
    if (formData.contrasena !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success('¡Registro exitoso!Por favor, inicia sesión.', );
    }, 1500);
  };

  return (
    <div className="login">
      <form onSubmit={handleSubmit} className="login-form">
        <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Crea tu cuenta 🌸</h2>

        <div className="input-group">
          <input
            type="text"
            name="nombre_completo"
            placeholder="Nombre completo"
            value={formData.nombre_completo}
            onChange={handleChange}
            className={errors.nombre_completo ? 'error' : ''}
          />
        </div>
        {errors.nombre_completo && <div className="error-message">{errors.nombre_completo}</div>}

        <div className="row-pair">
          <div className="input-group">
            <input
              type="email"
              name="correo_electronico"
              placeholder="Correo electrónico"
              value={formData.correo_electronico}
              onChange={handleChange}
              className={errors.correo_electronico ? 'error' : ''}
            />
          </div>
          <div className="input-group">
            <input
              type="text"
              name="telefono"
              placeholder="Teléfono"
              value={formData.telefono}
              onChange={handleChange}
              className={errors.telefono ? 'error' : ''}
            />
          </div>
        </div>
        {errors.correo_electronico && <div className="error-message">{errors.correo_electronico}</div>}
        {errors.telefono && <div className="error-message">{errors.telefono}</div>}

        <div className="row-pair">
          <div className="input-group">
            <input
              type="password"
              name="contrasena"
              placeholder="Contraseña"
              value={formData.contrasena}
              onChange={handleChange}
              className={errors.contrasena ? 'error' : ''}
            />
          </div>
          <div className="input-group">
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirmar contraseña"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={errors.confirmPassword ? 'error' : ''}
            />
          </div>
        </div>
        {errors.contrasena && <div className="error-message">{errors.contrasena}</div>}
        {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}

        <div className="center-button-container">
          <button type="submit" className="button" disabled={isLoading}>
            {isLoading ? 'Registrando...' : 'Registrarse'}
          </button>
        </div>

        <p style={{ marginTop: '1rem', textAlign: 'center' }}>
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" style={{ color: '#6366f1', fontWeight: 'bold' }}>
            Inicia sesión aquí
          </Link>
        </p>
      </form>
      <ToastContainer />
    </div>
  );
};

export default Register;
