import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
const API_KEY = import.meta.env.VITE_API_KEY;

function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();
  const inputRef = useRef();

  useEffect(() => {
    if (query.length > 2) {
      fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=tr-TR&query=${query}`
      )
        .then((res) => res.json())
        .then((data) => setSuggestions(data.results.slice(0, 5)));
    } else {
      setSuggestions([]);
    }
  }, [query]);

  const handleSearch = () => {
    if (query.trim() !== "") {
      navigate(`/search?q=${query}`);
      setSuggestions([]);
    }
  };

  const handleClickSuggestion = (movieId) => {
    navigate(`/movie/${movieId}`);
    setQuery("");
    setSuggestions([]);
  };

  return (
    <div
      style={{
        position: "relative",
        width: "300px",
        margin: "0 auto",
        display: "flex",
        gap: "10px",
      }}
    >
      <input
        type="text"
        ref={inputRef}
        placeholder="Film ara..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "8px",
          flex: 1,
          border: "1px solid #ccc",
          borderRadius: "8px",
        }}
      />
      <button
        onClick={handleSearch}
        style={{
          padding: "8px 12px",
          backgroundColor: "#ff3d00",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Ara
      </button>

      {suggestions.length > 0 && (
        <ul className="search-dropdown">
          {suggestions.map((movie) => (
            <li key={movie.id} onClick={() => handleClickSuggestion(movie.id)}>
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w92${movie.poster_path}`
                    : "https://via.placeholder.com/40x60?text=No+Image"
                }
                alt={movie.title}
              />
              {movie.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;
