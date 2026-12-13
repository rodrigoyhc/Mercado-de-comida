import { Link, useNavigate } from 'react-router-dom';
import heroPlaceholderImg from '../assets/hero-placeholder.svg';
import SearchBar from '../components/SearchBar.jsx';
import {
  ArrowRightIcon,
  InfoIcon,
  PlusIcon,
} from '../components/icons/Icons.jsx';

export default function HomePage() {
  const navigate = useNavigate();

  function handleSearch(searchText) {
    const query = searchText ? `?search=${encodeURIComponent(searchText)}` : '';
    navigate(`/puestos${query}`);
  }

  return (
    <section className="home-page">
      <SearchBar placeholder="empieza a buscar" onSearch={handleSearch} />

      {/* Bloque hero placeholder: puedes personalizar esta imagen y textos introductorios */}
      <article className="hero-tile">
        <div className="hero-tile__media">
          <img
            src={heroPlaceholderImg}
            alt="Puesto tradicional de comida típica"
            className="hero-tile__img"
          />
          <span className="hero-tile__tag">Tacos &ldquo;Don Juan&rdquo;</span>
        </div>

        <div className="hero-tile__copy">
          <h1 className="hero-tile__title">Explora entre más de 1000 locales</h1>
          <p className="hero-tile__subtitle">
            En Questa puedes buscar entre varias opciones para la cena de hoy
          </p>
        </div>
      </article>

      <div className="home-cta-row">
        <span className="home-cta-text">
          haz click aquí para explorar el catálogo
        </span>
        <Link
          to="/puestos"
          className="home-cta-arrow"
          aria-label="Explorar el catálogo de puestos"
        >
          <ArrowRightIcon size={24} />
        </Link>
      </div>

      <div className="home-metro-links">
        <Link to="/puestos/nuevo" className="metro-nav-tile">
          <PlusIcon size={18} />
          <span>Registrar puesto</span>
        </Link>
        <Link to="/quienes-somos" className="metro-nav-tile">
          <InfoIcon size={18} />
          <span>Quiénes somos</span>
        </Link>
      </div>
    </section>
  );
}
