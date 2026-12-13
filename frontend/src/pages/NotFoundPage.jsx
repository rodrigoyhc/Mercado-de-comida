import { Link, useNavigate } from 'react-router-dom';
import chefNotFoundImg from '../assets/404_icon.png';
import SearchBar from '../components/SearchBar.jsx';

export default function NotFoundPage() {
  const navigate = useNavigate();

  function handleSearch(query) {
    const suffix = query ? `?search=${encodeURIComponent(query)}` : '';
    navigate(`/puestos${suffix}`);
  }

  return (
    <section className="not-found-page">
      <img
        src={chefNotFoundImg}
        alt="Contenido no encontrado"
        className="not-found-img"
      />
      <h1 className="not-found-title">Este contenido no existe o fue eliminado</h1>
      <p className="not-found-subtitle">
        Sin embargo, puedes buscar otros puestos o regresar a nuestra página
        principal <Link to="/"><strong>aquí</strong></Link>
      </p>

      <SearchBar placeholder="empieza a buscar" onSearch={handleSearch} />
    </section>
  );
}
