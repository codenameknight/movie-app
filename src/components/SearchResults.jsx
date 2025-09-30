import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import MovieCard from "./MovieCard";
const API_KEY = import.meta.env.VITE_API_KEY;

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function SearchResults({ favorites, setFavorites }) {
  const query = useQuery().get("q"); // ?q=incep
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!query) return;

    setLoading(true);
    fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=tr-TR&query=${query}`
    )
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [query]);

  if (loading) return <p style={{ color: "black" }}>Yükleniyor...</p>;
  if (!movies || movies.length === 0)
    return <p style={{ color: "black" }}>Sonuç bulunamadı.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "black", textAlign: "center", marginBottom: "20px" }}>
        Arama Sonuçları: "{query}"
      </h1>

      {/* Ana Sayfa'ya Dön Butonu */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "8px 16px",
            backgroundColor: "#ff3d00",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Ana Sayfa’ya Dön
        </button>
      </div>

      <div className="grid-container">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            title={movie.title}
            releaseDate={movie.release_date}
            rating={movie.vote_average}
            posterPath={movie.poster_path}
            favorites={favorites}
            setFavorites={setFavorites}
          />
        ))}
      </div>
    </div>
  );
}

export default SearchResults;
