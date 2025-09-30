import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import "../App.css";
const API_KEY = import.meta.env.VITE_API_KEY;

function MovieDetail({ favorites, setFavorites }) {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=tr-TR`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Film bulunamadı!");
        return res.json();
      })
      .then((data) => {
        setMovie(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="spinner"></div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!movie) return null;

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
    : "https://via.placeholder.com/300x450?text=No+Image";

  const isFavorite = favorites.some((fav) => fav.id === movie.id);

  const toggleFavorite = () => {
    if (isFavorite) {
      setFavorites(favorites.filter((fav) => fav.id !== movie.id));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  return (
    <div className="movie-detail-container">
      <div className="movie-detail-card">
        <img
          src={posterUrl}
          alt={movie.title}
          className="movie-detail-poster"
        />
        <div className="movie-detail-info">
          <h1>{movie.title}</h1>
          <p className="movie-detail-date">📅 {movie.release_date}</p>
          <p className="movie-detail-rating">⭐ {movie.vote_average}</p>
          <p className="movie-detail-overview">{movie.overview}</p>

          <button className="fav-btn" onClick={toggleFavorite}>
            {isFavorite ? "❤️ Favorilerden Çıkar" : "🤍 Favorilere Ekle"}
          </button>

          <div className="nav-buttons">
            <button onClick={() => navigate(-1)} className="back-btn">
              ⬅ Geri Dön
            </button>
            <button onClick={() => navigate("/")} className="home-btn">
              🏠 Ana Sayfaya Dön
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
