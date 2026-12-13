import { useEffect, useState } from 'react';
import { SearchIcon } from './icons/Icons.jsx';

export default function SearchBar({
  initialValue = '',
  placeholder = 'empieza a buscar',
  onSearch,
  ariaLabel = 'Buscar puestos o platillos',
}) {
  const [query, setQuery] = useState(initialValue);

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(query.trim());
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit} role="search">
      <input
        type="search"
        className="search-bar__input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
      />
      <button type="submit" className="search-bar__btn" aria-label="Buscar">
        <SearchIcon size={19} />
      </button>
    </form>
  );
}
