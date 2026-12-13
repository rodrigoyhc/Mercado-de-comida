import { TIPOS, ZONAS } from '../config/catalogos.js';

/**
 * Barra de filtros utilizando controles <select> nativos del navegador
 * para preservar la interfaz nativa del sistema operativo (macOS, etc.).
 */
export default function NativeFilterBar({
  zona,
  tipo,
  onZonaChange,
  onTipoChange,
  onReset,
}) {
  const hasActiveFilters = Boolean(zona || tipo);

  return (
    <div className="native-filter-bar" role="region" aria-label="Filtros del catálogo">
      <div className="native-filter-group">
        <label htmlFor="filter-zona" className="native-filter-label">
          Zona
        </label>
        <select
          id="filter-zona"
          className="native-select"
          value={zona}
          onChange={(e) => onZonaChange(e.target.value)}
        >
          <option value="">Todos</option>
          {ZONAS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="native-filter-group">
        <label htmlFor="filter-tipo" className="native-filter-label">
          Tipo
        </label>
        <select
          id="filter-tipo"
          className="native-select"
          value={tipo}
          onChange={(e) => onTipoChange(e.target.value)}
        >
          <option value="">Todos</option>
          {TIPOS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          className="metro-btn metro-btn--outline"
          onClick={onReset}
        >
          Limpiar filtros
        </button>
      )}
    </div>
  );
}
