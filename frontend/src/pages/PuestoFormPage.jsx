import { useCallback, useEffect, useReducer, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createPuesto, getPuestoById, updatePuesto } from '../api/puestosApi.js';
import { UploadIcon } from '../components/icons/Icons.jsx';
import { DEFAULT_HORARIO, TIPOS, ZONAS } from '../config/catalogos.js';
import { useToast } from '../context/ToastContext.jsx';
import { useFetch } from '../hooks/useFetch.js';
import {
  INITIAL_PUESTO_FORM_STATE,
  puestoFormReducer,
} from '../reducers/puestoFormReducer.js';
import {
  compressImageFileToDataUrl,
  getSafeImageSrc,
  validatePuestoForm,
} from '../utils/validators.js';
import NotFoundPage from './NotFoundPage.jsx';

export default function PuestoFormPage({ mode = 'create' }) {
  const isEdit = mode === 'edit';
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [state, dispatch] = useReducer(
    puestoFormReducer,
    INITIAL_PUESTO_FORM_STATE
  );
  const [dragActive, setDragActive] = useState(false);
  const [processingImage, setProcessingImage] = useState(false);

  const fetchForEdit = useCallback(
    (signal) => getPuestoById(id, signal),
    [id]
  );
  const { data: existingPuesto, loading: loadingPuesto, error: loadError, status } =
    useFetch(fetchForEdit, { enabled: isEdit && Boolean(id) });

  useEffect(() => {
    if (isEdit && existingPuesto) {
      dispatch({ type: 'HYDRATE', payload: existingPuesto });
    }
  }, [isEdit, existingPuesto]);

  if (isEdit && loadingPuesto) {
    return (
      <section className="form-page" aria-busy="true">
        <div className="skeleton-tile" />
        <div className="skeleton-tile" />
      </section>
    );
  }

  if (isEdit && status === 404) {
    return <NotFoundPage />;
  }

  if (isEdit && loadError) {
    return (
      <section className="form-page">
        <div className="state-tile" role="alert">
          <p>{loadError.message}</p>
        </div>
      </section>
    );
  }

  const { values, errors, submitting, submitError } = state;
  const safePreviewSrc = getSafeImageSrc(values.imagenUrl);

  function handleFieldChange(field) {
    return (event) => {
      dispatch({ type: 'SET_FIELD', field, value: event.target.value });
    };
  }

  async function processSelectedFile(file) {
    if (!file) return;
    setProcessingImage(true);
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      dispatch({ type: 'SET_FIELD', field: 'imagenUrl', value: dataUrl });
    } catch (err) {
      dispatch({
        type: 'SET_ERRORS',
        errors: { ...errors, imagenUrl: err.message },
      });
    } finally {
      setProcessingImage(false);
    }
  }

  function handleFileInputChange(event) {
    const file = event.target.files?.[0];
    processSelectedFile(file);
  }

  function handleDrop(event) {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer?.files?.[0];
    processSelectedFile(file);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validatePuestoForm(values);
    if (Object.keys(validationErrors).length > 0) {
      dispatch({ type: 'SET_ERRORS', errors: validationErrors });
      return;
    }

    const payload = {
      nombre: values.nombre.trim(),
      platilloTipico: values.platilloTipico.trim(),
      zona: values.zona,
      tipo: values.tipo,
      horario: values.horario.trim() || DEFAULT_HORARIO,
      descripcion: values.descripcion.trim(),
      imagenUrl: values.imagenUrl.trim(),
    };

    dispatch({ type: 'SUBMIT_START' });

    try {
      const saved = isEdit
        ? await updatePuesto(id, payload)
        : await createPuesto(payload);

      dispatch({ type: 'SUBMIT_SUCCESS' });
      showToast(
        isEdit ? 'Puesto actualizado correctamente.' : 'Puesto registrado correctamente.',
        'success'
      );
      navigate(`/puestos/${encodeURIComponent(saved._id)}`, { replace: true });
    } catch (err) {
      dispatch({ type: 'SUBMIT_ERROR', error: err.message });
    }
  }

  function handleCancel() {
    if (isEdit && id) {
      navigate(`/puestos/${encodeURIComponent(id)}`);
    } else {
      navigate(-1);
    }
  }

  return (
    <section className="form-page">
      <h1 className="form-heading">
        {isEdit ? 'Editar puesto' : 'Registrar nuevo puesto'}
      </h1>

      {submitError && (
        <div className="alert-banner" role="alert">
          {submitError}
        </div>
      )}

      <form className="metro-form" onSubmit={handleSubmit} noValidate>
        <div className="metro-field">
          <label htmlFor="puesto-nombre" className="metro-label">
            Nombre
          </label>
          <input
            id="puesto-nombre"
            type="text"
            className="metro-input"
            placeholder="Ej. Tacos don Juan"
            value={values.nombre}
            onChange={handleFieldChange('nombre')}
            required
          />
          {errors.nombre && <p className="field-error">{errors.nombre}</p>}
        </div>

        <div className="metro-field">
          <label htmlFor="puesto-platillo" className="metro-label">
            Platillo Típico
          </label>
          <input
            id="puesto-platillo"
            type="text"
            className="metro-input"
            placeholder="Ej. Tacos al pastor"
            value={values.platilloTipico}
            onChange={handleFieldChange('platilloTipico')}
            required
          />
          {errors.platilloTipico && (
            <p className="field-error">{errors.platilloTipico}</p>
          )}
        </div>

        {/* La zona de subir/arrastrar imagen pertenece únicamente a la creación de local */}
        {!isEdit ? (
          <div className="metro-field">
            <label htmlFor="puesto-imagen-file" className="metro-label">
              Imagen
            </label>
            <div
              className={`upload-dropzone ${dragActive ? 'upload-dropzone--active' : ''}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
            >
              <input
                id="puesto-imagen-file"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="upload-dropzone__input"
                onChange={handleFileInputChange}
                aria-label="Haga clic para subir su imagen o arrástrela aquí"
              />
              {safePreviewSrc ? (
                <div className="upload-preview-wrap">
                  <img
                    src={safePreviewSrc}
                    alt="Vista previa del puesto"
                    className="upload-preview-img"
                  />
                  <span>
                    {processingImage
                      ? 'Procesando imagen...'
                      : 'Haz clic o arrastra otra imagen para reemplazarla'}
                  </span>
                </div>
              ) : (
                <>
                  <UploadIcon size={28} />
                  <span>
                    {processingImage
                      ? 'Procesando imagen...'
                      : 'Haga clic para subir su imagen o arrástrela aquí'}
                  </span>
                </>
              )}
            </div>

            <input
              id="puesto-imagen-url"
              type="url"
              className="metro-input"
              placeholder="O pega la URL de la imagen (https://...)"
              value={values.imagenUrl.startsWith('data:') ? '' : values.imagenUrl}
              onChange={handleFieldChange('imagenUrl')}
              aria-label="URL de la imagen del puesto"
            />
            {values.imagenUrl && (
              <button
                type="button"
                className="metro-btn metro-btn--outline"
                onClick={() =>
                  dispatch({ type: 'SET_FIELD', field: 'imagenUrl', value: '' })
                }
              >
                Quitar imagen
              </button>
            )}
            {errors.imagenUrl && <p className="field-error">{errors.imagenUrl}</p>}
          </div>
        ) : (
          <div className="metro-field">
            <label htmlFor="puesto-imagen-url" className="metro-label">
              URL de imagen
            </label>
            <input
              id="puesto-imagen-url"
              type="url"
              className="metro-input"
              placeholder="https://ejemplo.com/imagen.jpg"
              value={values.imagenUrl}
              onChange={handleFieldChange('imagenUrl')}
            />
            {errors.imagenUrl && <p className="field-error">{errors.imagenUrl}</p>}
          </div>
        )}

        <div className="form-grid-two">
          <div className="metro-field">
            <label htmlFor="puesto-zona" className="metro-label">
              Zona
            </label>
            <select
              id="puesto-zona"
              className="native-select"
              value={values.zona}
              onChange={handleFieldChange('zona')}
              required
            >
              <option value="">Selecciona una zona</option>
              {ZONAS.map((zona) => (
                <option key={zona} value={zona}>
                  {zona}
                </option>
              ))}
            </select>
            {errors.zona && <p className="field-error">{errors.zona}</p>}
          </div>

          <div className="metro-field">
            <label htmlFor="puesto-tipo" className="metro-label">
              Tipo
            </label>
            <select
              id="puesto-tipo"
              className="native-select"
              value={values.tipo}
              onChange={handleFieldChange('tipo')}
              required
            >
              <option value="">Selecciona un tipo</option>
              {TIPOS.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {tipo}
                </option>
              ))}
            </select>
            {errors.tipo && <p className="field-error">{errors.tipo}</p>}
          </div>
        </div>

        <div className="metro-field">
          <label htmlFor="puesto-horario" className="metro-label">
            Horario (opcional)
          </label>
          <input
            id="puesto-horario"
            type="text"
            className="metro-input"
            placeholder="Ej. 8:00 - 20:00 (si se deja vacío: No definido)"
            value={values.horario}
            onChange={handleFieldChange('horario')}
          />
        </div>

        <div className="metro-field">
          <label htmlFor="puesto-descripcion" className="metro-label">
            Descripción
          </label>
          <textarea
            id="puesto-descripcion"
            className="metro-textarea"
            placeholder="Ej. En tacos don Juan nos dedicamos a..."
            value={values.descripcion}
            onChange={handleFieldChange('descripcion')}
            required
          />
          {errors.descripcion && (
            <p className="field-error">{errors.descripcion}</p>
          )}
        </div>

        <div className="form-actions-row">
          <button
            type="button"
            className="metro-btn metro-btn--cancel"
            onClick={handleCancel}
            disabled={submitting}
          >
            cancelar
          </button>
          <button
            type="submit"
            className="metro-btn metro-btn--success"
            disabled={submitting || processingImage}
          >
            {submitting
              ? 'guardando...'
              : isEdit
                ? 'guardar cambios'
                : 'registrar'}
          </button>
        </div>
      </form>
    </section>
  );
}
