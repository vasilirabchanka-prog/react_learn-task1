function GenreSelect({ genres = [], selectedGenre, onSelect }) {
  return (
    <ul className="genre-select">
      {genres.map(genre => (
        <li key={genre}>
          <button
            className={`genre-select__btn${genre === selectedGenre ? ' genre-select__btn--active' : ''}`}
            onClick={() => onSelect && onSelect(genre)}
          >
            {genre}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default GenreSelect;
