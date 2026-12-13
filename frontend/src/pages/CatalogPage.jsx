import { useCallback, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getPuestos } from '../api/puestosApi.js';
import NativeFilterBar from '../components/NativeFilterBar.jsx';
import PuestoCard from '../components/PuestoCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { FilterIcon } from '../components/icons/Icons.jsx';
import { useFetch } from '../hooks/useFetch.js';

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(true);

  const search = searchParams.get('search') ?? '';
  const zona = searchParams.get('zona') ?? '';
  const tipo = searchParams.get('tipo') ?? '';

  const fetchCatalog = useCallback(
    (signal) => getPuestos({ zona, tipo, search }, signal),
    [zona, tipo, search]
  );

  const { data: puestos, loading, error, refetch } = useFetch(fetchCatalog, {
    initialData: [],
  });

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  }

  function handleResetFilters() {
    const next = new URLSearchParams();
    if (search) next.set('search', search);
    setSearchParams(next);
  }

  function handleClearAll() {
    setSearchParams(new URLSearchParams());
  }

  const list = Array.isArray(puestos) ? puestos : [];

  return (
    <section className="catalog-page">
      <h1 className="sr-only">Catálogo de puestos</h1>

      <div className="catalog-top-row">
        <SearchBar
          initialValue={search}
          placeholder="empieza a buscar"
          onSearch={(val) => updateParam('search', val)}
        />
        <button
          type="button"
          className="filter-toggle-btn"
          aria-expanded={showFilters}
          aria-controls="catalog-native-filters"
          aria-label="Mostrar u ocultar filtros"
          onClick={() => setShowFilters((prev) => !prev)}
        >
          <FilterIcon size={22} />
        </button>
      </div>

      {showFilters && (
        <div id="catalog-native-filters">
          <NativeFilterBar
            zona={zona}
            tipo={tipo}
            onZonaChange={(val) => updateParam('zona', val)}
            onTipoChange={(val) => updateParam('tipo', val)}
            onReset={handleResetFilters}
          />
        </div>
      )}

      <p className="filter-summary">
        Zona: {zona || 'Todos'} &nbsp;&nbsp; Tipo: {tipo || 'Todos'}
      </p>

      {loading && (
        <div className="catalog-list" aria-busy="true" aria-label="Cargando puestos">
          <div className="skeleton-tile" />
          <div className="skeleton-tile" />
          <div className="skeleton-tile" />
        </div>
      )}

      {!loading && error && (
        <div className="state-tile" role="alert">
          <p>{error.message}</p>
          <button
            type="button"
            className="metro-btn metro-btn--primary"
            onClick={refetch}
          >
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && list.length === 0 && (
        <div className="state-tile">
          <p>No se encontraron puestos con los criterios seleccionados.</p>
          {(search || zona || tipo) && (
            <button
              type="button"
              className="metro-btn metro-btn--outline"
              onClick={handleClearAll}
            >
              Ver todos los puestos
            </button>
          )}
        </div>
      )}

      {!loading && !error && list.length > 0 && (
        <div className="catalog-list">
          {list.map((puesto) => (
            <PuestoCard key={puesto._id} puesto={puesto} />
          ))}
        </div>
      )}
    </section>
  );
}
