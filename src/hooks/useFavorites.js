import { useState, useEffect } from "react";

export function useFavorites() {
  const [favorites, setFavorites] = useState([]);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
    setInitialized(true);
  }, []);

  useEffect(() => {
    if (initialized) {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    }
  }, [favorites, initialized]);

  const toggleFavorites = (movie) => {
    const exists = favorites.some((fav) => fav.id === movie.id);
    if (exists) {
      setFavorites(favorites.filter((fav) => fav.id !== movie.id));
    } else {
      setFavorites([
        ...favorites,
        {
          title: movie.title,
          poster_path: movie.poster_path,
          release_date: movie.release_date,
          id: movie.id,
          overview: movie.overview,
          vote_average: movie.vote_average,
        },
      ]);
    }
  };

  const isFavorites = (movieId) => favorites.some((fav) => fav.id === movieId);

  return { favorites, setFavorites, initialized, toggleFavorites, isFavorites };
}
