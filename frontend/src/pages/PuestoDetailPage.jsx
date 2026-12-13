import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deletePuesto, getPuestoById } from '../api/puestosApi.js';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal.jsx';
import {
  BackIcon,
  ClockIcon,
  DishIcon,
  EditIcon,
  MapPinIcon,
  PlusIcon,
  TrashIcon,
  UtensilsIcon,
} from '../components/icons/Icons.jsx';
import { DEFAULT_HORARIO } from '../config/catalogos.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { getSafeImageSrc } from '../utils/validators.js';
import NotFoundPage from './NotFoundPage.jsx';

export default function PuestoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const { showToast } = useToast();

  const [imgFailed, setImgFailed] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchPuesto = useCallback((signal) => getPuestoById(id, signal), [id]);
  const { data: puesto, loading, error, status, refetch } = useFetch(fetchPuesto);

  if (loading) {
    return (
      <section className="detail-page" aria-busy="true">
        <div className="skeleton-tile" />
        <div className="skeleton-tile" />
      </section>
    );
  }

  if (status === 404) {
    return <NotFoundPage />;
  }

  if (error || !puesto) {
    return (
      <section className="detail-page">
        <div className="state-tile" role="alert">
          <p>{error?.message || 'No se pudo cargar la información del puesto.'}</p>
          <button
            type="button"
            className="metro-btn metro-btn--primary"
            onClick={refetch}
          >
            Reintentar
          </button>
        </div>
      </section>
    );
  }

  const safeSrc = getSafeImageSrc(puesto.imagenUrl);
  const showImage = Boolean(safeSrc && !imgFailed);
  const horarioTexto = puesto.horario?.trim() || DEFAULT_HORARIO;

  async function handleConfirmDelete() {
    setDeleting(true);
    try {
      await deletePuesto(puesto._id);
      setDeleteModalOpen(false);
      showToast('Puesto eliminado correctamente.', 'success');
      navigate('/puestos', { replace: true });
    } catch (err) {
      setDeleting(false);
      showToast(err.message, 'error');
    }
  }

  return (
    <article className="detail-page">
      <div className="detail-back-row">
        {/* <Link to="/puestos" className="metro-btn metro-btn--outline">
          <BackIcon size={16} />
          <span>Volver al catálogo</span>
        </Link> */}

        {/* <Link to="/puestos/nuevo" className="metro-btn metro-btn--primary">
          <PlusIcon size={16} />
          <span>Registrar puesto</span>
        </Link> */}
      </div>

      <h1 className="detail-title">{puesto.nombre}</h1>

      <div className="detail-layout">
        <div className="detail-media">
          {showImage ? (
            <img
              src={safeSrc}
              alt={puesto.nombre}
              className="detail-media__img"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div className="puesto-card__fallback" aria-hidden="true">
              <DishIcon size={64} />
            </div>
          )}
        </div>

        <div className="metro-form">
          <ul className="detail-meta-list">
            <li className="detail-meta-item">
              <DishIcon size={20} />
              <span>
                <strong>Platillo típico:</strong> {puesto.platilloTipico}
              </span>
            </li>
            <li className="detail-meta-item">
              <MapPinIcon size={20} />
              <span>{puesto.zona}</span>
            </li>
            <li className="detail-meta-item">
              <UtensilsIcon size={20} />
              <span>{puesto.tipo}</span>
            </li>
            <li className="detail-meta-item">
              <ClockIcon size={20} />
              <span>{horarioTexto}</span>
            </li>
          </ul>

          <p className="detail-description">{puesto.descripcion}</p>
        </div>
      </div>
      <Link to="/puestos" className="metro-btn metro-btn--outline">
        <BackIcon size={16} />
        <span>Volver al catálogo</span>
      </Link>

      {isAdmin && (
        <section className="admin-actions-tile" aria-label="Acciones de administrador">
          <span className="admin-actions-label">Panel de administrador</span>
          <div className="admin-actions-btns">
            <Link
              to={`/puestos/${encodeURIComponent(puesto._id)}/editar`}
              className="metro-btn metro-btn--outline"
            >
              <EditIcon size={16} />
              <span>Editar</span>
            </Link>
            <button
              type="button"
              className="metro-btn metro-btn--danger"
              onClick={() => setDeleteModalOpen(true)}
            >
              <TrashIcon size={16} />
              <span>Eliminar</span>
            </button>
          </div>
        </section>
      )}

      <ConfirmDeleteModal
        isOpen={deleteModalOpen}
        itemName={puesto.nombre}
        deleting={deleting}
        onCancel={() => setDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </article>
  );
}
