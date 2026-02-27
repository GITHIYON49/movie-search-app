import { useState } from "react";
import { Navbar, SearchBar, CategoryDropdown } from "./components";
import { Home, Favorites, MovieDetails } from "./pages";
import { Route, Routes } from "react-router-dom";
import { useMovies } from "./hooks/useMovies";
import { useFavorites } from "./hooks/useFavorites";

const defaultCategory = { label: "Popular", endpoint: "movie/popular" };

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState(defaultCategory);

  const { movies, loading, error, totalPages } = useMovies(
    searchTerm,
    page,
    category,
  );
  const { favorites, setFavorites, initialized, toggleFavorites, isFavorites } =
    useFavorites();

  const handleSearch = (term) => {
    setSearchTerm(term);
    setPage(1);
  };

  const handleSelectCategory = (cat) => {
    setCategory(cat);
    setSearchTerm("");
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Navbar />
      <SearchBar onSearch={handleSearch} />

      <div className="w-11/12 mx-auto mt-5">
        <CategoryDropdown
          onSelectCategory={handleSelectCategory}
          selectedCategory={category}
        />
      </div>

      <main className="w-full">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                loading={loading}
                error={error}
                movies={movies}
                onToggleFavorites={toggleFavorites}
                isFavorites={isFavorites}
                page={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                initialized={initialized}
                setFavorites={setFavorites}
                onToggleFavorites={toggleFavorites}
                isFavorites={isFavorites}
              />
            }
          />
          <Route
            path="/movie/:id"
            element={
              <MovieDetails
                movies={movies}
                favorites={favorites}
                onToggleFavorites={toggleFavorites}
                isFavorites={isFavorites}
              />
            }
          />
        </Routes>
      </main>
    </>
  );
}

export default App;
