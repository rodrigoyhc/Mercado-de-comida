import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { loginRequest, registerRequest } from '../api/authApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import {
  validateLoginForm,
  validateRegisterForm,
} from '../utils/validators.js';

export default function AuthPage({ mode = 'login' }) {
  const isRegister = mode === 'register';
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, loginSession } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    nombre: '',
    email: '',
    username: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = location.state?.from || '/';

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  function handleChange(field) {
    return (event) => {
      const value = event.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[field];
          return copy;
        });
      }
      if (submitError) setSubmitError('');
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = isRegister
      ? validateRegisterForm(form)
      : validateLoginForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      const authData = isRegister
        ? await registerRequest({
            nombre: form.nombre.trim(),
            email: form.email.trim(),
            username: form.username.trim(),
            password: form.password,
          })
        : await loginRequest({
            email: form.email.trim(),
            password: form.password,
          });

      loginSession(authData);
      showToast(
        isRegister ? 'Cuenta creada correctamente.' : 'Sesión iniciada.',
        'success'
      );
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setSubmitError(err.message);
      setSubmitting(false);
    }
  }

  return (
    <section className="form-page">
      <div className="auth-tabs" role="tablist" aria-label="Acceso a QUESTA">
        <Link
          to="/login"
          state={location.state}
          className={`auth-tab ${!isRegister ? 'auth-tab--active' : ''}`}
        >
          Iniciar sesión
        </Link>
        <Link
          to="/register"
          state={location.state}
          className={`auth-tab ${isRegister ? 'auth-tab--active' : ''}`}
        >
          Registrarse
        </Link>
      </div>

      {submitError && (
        <div className="alert-banner" role="alert">
          {submitError}
        </div>
      )}

      <form className="metro-form" onSubmit={handleSubmit} noValidate>
        {isRegister && (
          <div className="metro-field">
            <label htmlFor="auth-nombre" className="metro-label">
              Nombre
            </label>
            <input
              id="auth-nombre"
              type="text"
              className="metro-input"
              placeholder="Ej. John Doe"
              value={form.nombre}
              onChange={handleChange('nombre')}
              required
            />
            {errors.nombre && <p className="field-error">{errors.nombre}</p>}
          </div>
        )}

        <div className="metro-field">
          <label htmlFor="auth-email" className="metro-label">
            Correo
          </label>
          <input
            id="auth-email"
            type="email"
            className="metro-input"
            placeholder="example@email.me"
            value={form.email}
            onChange={handleChange('email')}
            autoComplete="email"
            required
          />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>

        {isRegister && (
          <div className="metro-field">
            <label htmlFor="auth-username" className="metro-label">
              Nombre de usuario
            </label>
            <input
              id="auth-username"
              type="text"
              className="metro-input"
              placeholder="Ej. Anonimo"
              value={form.username}
              onChange={handleChange('username')}
              autoComplete="username"
              required
            />
            {errors.username && (
              <p className="field-error">{errors.username}</p>
            )}
          </div>
        )}

        <div className="metro-field">
          <label htmlFor="auth-password" className="metro-label">
            Contraseña
          </label>
          <input
            id="auth-password"
            type="password"
            className="metro-input"
            value={form.password}
            onChange={handleChange('password')}
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            required
          />
          {errors.password && <p className="field-error">{errors.password}</p>}
        </div>

        <div className="form-actions-row">
          <button
            type="button"
            className="metro-btn metro-btn--cancel"
            onClick={() => navigate('/')}
            disabled={submitting}
          >
            cancelar
          </button>
          <button
            type="submit"
            className="metro-btn metro-btn--success"
            disabled={submitting}
          >
            {submitting
              ? 'enviando...'
              : isRegister
                ? 'registrar'
                : 'ingresar'}
          </button>
        </div>
      </form>
    </section>
  );
}
