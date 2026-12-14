import { Link } from 'react-router-dom';
import { ArrowRightIcon, PlusIcon } from '../components/icons/Icons.jsx';

export default function AboutPage() {
  return (
    <section className="about-page">
      <h1 className="form-heading">Quiénes somos — QUESTA</h1>

      <div className="about-grid">
        <article className="about-tile">
          <h2>Mercado de comida típica</h2>
          <p>
            QUESTA conecta a los comensales con puestos locales y platillos
            insignia de la Comarca Lagunera, facilitando descubrir opciones
            auténticas por zona y categoría gastronómica.
          </p>
        </article>

        <article className="about-tile">
          <h2>Zonas participantes</h2>
          <p>
            Reunimos locales de Torreón, Gómez Palacio, Lerdo, Matamoros, San
            Pedro, Viesca y Saltillo, abarcando tacos y antojitos, desayunos y
            almuerzos, parrilla y cortes, mariscos, botanas y snacks, postres y
            nieves, así como bebidas y aguas frescas.
          </p>
        </article>

        <article className="about-tile">
          <h2>Comunidad colaborativa</h2>
          <p>
            Cualquier usuario registrado puede dar de alta nuevos puestos para
            compartir su lugar favorito, manteniendo la calidad del directorio
            bajo moderación administrativa.
          </p>
        </article>

        <article className="about-tile">
          <h2>Explora o participa</h2>
          <p>
            Consulta el catálogo abierto sin necesidad de cuenta o inicia
            sesión para recomendar un nuevo puesto tradicional.
          </p>
        </article>
      </div>

      <div className="home-metro-links">
        <Link to="/puestos" className="metro-btn metro-btn--primary">
          <span>Explorar catálogo</span>
          <ArrowRightIcon size={18} />
        </Link>
        <Link to="/puestos/nuevo" className="metro-btn metro-btn--outline">
          <PlusIcon size={18} />
          <span>Registrar puesto</span>
        </Link>
      </div>
    </section>
  );
}
