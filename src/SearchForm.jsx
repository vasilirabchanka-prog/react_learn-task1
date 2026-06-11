import { useState } from 'react';

function SearchForm({ initialQuery = '', onSearch }) {
  const [query, setQuery] = useState(initialQuery);

  const triggerSearch = () => {
    if (onSearch) onSearch(query);
  };

  return (
    <div className="search-form">
      <input
        className="search-form__input"
        type="text"
        value={query}
        placeholder="What do you want to watch?"
        onChange={e => setQuery(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && triggerSearch()}
      />
      <button className="search-form__btn" onClick={triggerSearch}>
        Search
      </button>
    </div>
  );
}

export default SearchForm;
