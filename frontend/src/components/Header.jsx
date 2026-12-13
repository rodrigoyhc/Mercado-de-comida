import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.png';
import { useAuth } from '../context/AuthContext.jsx';
import { LoginIcon, LogoutIcon, PlusIcon } from './icons/Icons.jsx';

export default function Header() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="brand-link" aria-label="QUESTA Inicio">
          <span className="brand-logo-wrap">
            <img src={logoImg} alt="Logo QUESTA" className="brand-logo-img" />
          </span>
          <span className="brand-wordmark">QUESTA</span>
        </Link>

        {isAuthenticated ? (
          <div className="header-actions">
            <div className="header-user-info">
              <span>signed as:</span>
              <span className="header-user-name">{user?.username}</span>
            </div>
            <Link to="/puestos/nuevo" className="header-tile-btn">
              <PlusIcon size={16} />
              <span>Puesto</span>
            </Link>
            <button
              type="button"
              onClick={logout}
              className="header-tile-btn"
              aria-label="Cerrar sesión"
            >
              <LogoutIcon size={16} />
              <span>Salir</span>
            </button>
          </div>
        ) : (
          <Link to="/login" className="header-login-link">
            <span>login</span>
            <span className="header-login-box">
              <LoginIcon size={24} />
            </span>
          </Link>
        )}
      </div>
    </header>
  );
}
