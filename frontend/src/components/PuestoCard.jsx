import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getSafeImageSrc } from '../utils/validators.js';
import { DishIcon } from './icons/Icons.jsx';

export default function PuestoCard({ puesto }) {
  const [imgFailed, setImgFailed] = useState(false);
  const safeSrc = getSafeImageSrc(puesto.imagenUrl);
  const showImage = Boolean(safeSrc && !imgFailed);

  return (
    <article className="puesto-card-wrap">
      <Link to={`/puestos/${encodeURIComponent(puesto._id)}`} className="puesto-card">
        <div className="puesto-card__thumb">
          {showImage ? (
            <img
              src={safeSrc}
              alt={puesto.nombre}
              className="puesto-card__img"
              loading="lazy"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div className="puesto-card__fallback" aria-hidden="true">
              <DishIcon size={36} />
            </div>
          )}
        </div>

        <div className="puesto-card__body">
          <h2 className="puesto-card__title">{puesto.nombre}</h2>
          <p className="puesto-card__meta">
            <strong>Plato Insignia:</strong> {puesto.platilloTipico}
          </p>
          <p className="puesto-card__meta">
            <strong>Zona:</strong> {puesto.zona}
          </p>
          <p className="puesto-card__meta">
            <strong>Tipo:</strong> {puesto.tipo}
          </p>
        </div>
      </Link>
    </article>
  );
}
