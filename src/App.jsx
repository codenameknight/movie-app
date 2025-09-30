import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import { useEffect, useState } from "react";
import "./App.css";
import Home from "./components/Home";
import MovieDetail from "./components/MovieDetail";
import SearchBar from "./components/SearchBar";
import SearchResults from "./components/SearchResults";

function App() {
  // localStorage'dan favorileri al
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  // favorites değiştiğinde localStorage'ı güncelle
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);
  return (
    <div>
      <Router>
        <div style={{ padding: "20px" }}>
          <SearchBar />
          <Routes>
            <Route
              path="/"
              element={
                <Home favorites={favorites} setFavorites={setFavorites} />
              }
            />
            <Route
              path="/movie/:id"
              element={
                <MovieDetail
                  favorites={favorites}
                  setFavorites={setFavorites}
                />
              }
            />
            <Route
              path="/search"
              element={
                <SearchResults
                  favorites={favorites}
                  setFavorites={setFavorites}
                />
              }
            />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
