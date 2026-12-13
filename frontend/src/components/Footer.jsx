import { Link } from 'react-router-dom';
import { ENV } from '../config/env.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <span>{ENV.APP_NAME} — Directorio de Comida Típica</span>
        <nav className="site-footer__links" aria-label="Navegación secundaria">
          <Link to="/">Inicio</Link>
          <Link to="/puestos">Catálogo</Link>
          <Link to="/puestos/nuevo">Registrar puesto</Link>
          <Link to="/quienes-somos">Quiénes somos</Link>
        </nav>
      </div>
    </footer>
  );
}
