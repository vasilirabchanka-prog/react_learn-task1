import { useState } from 'react';
import Counter from './Counter';
import SearchForm from './SearchForm';
import GenreSelect from './GenreSelect';
import './App.css';

const GENRES = ['All', 'Documentary', 'Comedy', 'Horror', 'Crime'];

function App() {
  const [searchResult, setSearchResult] = useState(null);
  const [selectedGenre, setSelectedGenre] = useState('All');

  return (
    <div className="demo">
      <section className="demo__section">
        <h2 className="demo__heading">Counter</h2>
        <Counter initialValue={10} />
      </section>

      <section className="demo__section">
        <h2 className="demo__heading">SearchForm</h2>
        <SearchForm
          initialQuery="React"
          onSearch={q => setSearchResult(q)}
        />
        {searchResult !== null && (
          <p className="demo__output">Last search: <strong>{searchResult || '(empty)'}</strong></p>
        )}
      </section>

      <section className="demo__section">
        <h2 className="demo__heading">GenreSelect</h2>
        <GenreSelect
          genres={GENRES}
          selectedGenre={selectedGenre}
          onSelect={setSelectedGenre}
        />
        <p className="demo__output">Selected: <strong>{selectedGenre}</strong></p>
      </section>
    </div>
  );
}

export default App;
