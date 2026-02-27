import { MovieCard } from "../../components";

function EmptyState() {
  return <p className="text-center text-gray-400 mt-20">No favorites yet.</p>;
}

function FavoritesGrid({ favorites, onToggleFavorites, isFavorites }) {
  if (!favorites?.length) return <EmptyState />;

  return (
    <div className="w-11/12 mx-auto my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {favorites.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onToggleFavorites={() => onToggleFavorites(movie)}
          isFavorites={isFavorites(movie.id)}
        />
      ))}
    </div>
  );
}

function Favorites({
  favorites,
  initialized,
  setFavorites,
  onToggleFavorites,
  isFavorites,
}) {
  return (
    <FavoritesGrid
      favorites={favorites}
      onToggleFavorites={onToggleFavorites}
      isFavorites={isFavorites}
    />
  );
}

export default Favorites;
