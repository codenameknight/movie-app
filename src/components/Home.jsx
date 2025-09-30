import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

import MovieCard from "./MovieCard";

const API_KEY = import.meta.env.VITE_API_KEY;

function Home({ favorites, setFavorites }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false); // favori gösterme state'i

  // Sayfa açıldığında popüler filmleri yükle
  useEffect(() => {
    if (showFavorites) return; // favoriler gösteriliyorsa API çağırma

    setLoading(true);
    setError(null);

    fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=tr-TR`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Film bulunamadı!");
        return res.json();
      })
      .then((data) => {
        setMovies(data.results || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [showFavorites]);

  if (loading) return <div className="spinner"></div>;
  if (error) return <div className="error-message">{error}</div>;

  const displayedMovies = showFavorites ? favorites : movies;

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button
          onClick={() => setShowFavorites(!showFavorites)}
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
          {showFavorites ? "Popüler Filmleri Göster" : "Favorileri Göster"}
        </button>
      </div>

      <h1 style={{ color: "black", textAlign: "center", marginBottom: "20px" }}>
        {showFavorites ? "Favori Filmler" : "Popüler Filmler"}
      </h1>

      <div className="grid-container">
        {displayedMovies.map((movie) => (
          <Link key={movie.id} to={`/movie/${movie.id}`}>
            <MovieCard
              movie={movie}
              title={movie.title}
              releaseDate={movie.release_date}
              rating={movie.vote_average}
              posterPath={movie.poster_path}
              favorites={favorites}
              setFavorites={setFavorites}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
