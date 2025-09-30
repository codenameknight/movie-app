import { Link } from "react-router-dom";
import "../App.css";

function MovieCard({
  movie,
  title,
  releaseDate,
  rating,
  posterPath,
  favorites,
  setFavorites,
}) {
  const isFavorite = favorites.some((fav) => fav.id === movie.id);

  const toggleFavorite = (e) => {
    e.stopPropagation(); // tıklamanın linke gitmesini engeller
    e.preventDefault();
    if (isFavorite) {
      setFavorites(favorites.filter((fav) => fav.id !== movie.id));
    } else {
      setFavorites([...favorites, movie]);
    }
  };
  const posterUrl = posterPath
    ? `https://image.tmdb.org/t/p/w200${posterPath}`
    : `https://via.placeholder.com/200x300?text=No+Image`;

  return (
    <div className="movie-card">
      {/* Link sadece poster ve başlık için */}
      <Link to={`/movie/${movie.id}`}>
        <img
          src={posterUrl}
          alt={title}
          style={{ width: "200px", borderRadius: "8px" }}
        />
        <h3>{title}</h3>
        <p>({releaseDate})</p>
        <p>⭐ {rating}</p>
      </Link>

      <button
        onClick={toggleFavorite}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: "0.9rem",
          color: isFavorite ? "red" : "white",
          marginTop: "5px",
        }}
      >
        {isFavorite ? "🩷" : "🤍"} Favoriler
        {isFavorite ? "den Çıkar" : "e Ekle"}
      </button>
    </div>
  );
}

export default MovieCard;
