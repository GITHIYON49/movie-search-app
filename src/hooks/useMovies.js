import { useState, useEffect } from "react";

const api_key = import.meta.env.VITE_MOVIE_API_KEY;
const api_url = import.meta.env.VITE_MOVIE_URL;

export function useMovies(searchTerm, page, category) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = searchTerm
          ? `${api_url}search/movie?api_key=${api_key}&query=${encodeURIComponent(searchTerm)}&page=${page}`
          : `${api_url}${category?.endpoint || "movie/popular"}?api_key=${api_key}&page=${page}`;

        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch movies");

        const data = await res.json();
        setMovies(data.results);
        setTotalPages(Math.min(data.total_pages || 0, 500));
      } catch (err) {
        setError("Failed to fetch movies");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [searchTerm, page, category]);

  return { movies, loading, error, totalPages };
}
