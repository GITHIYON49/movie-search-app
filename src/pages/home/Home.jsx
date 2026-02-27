import { MovieCard, Spinner, ErrorMessage, Pagination } from "../../components";

function EmptyState() {
  return (
    <div className="w-full text-white flex items-center justify-center text-lg capitalize text-center">
      <p>No movies found. Try another search.</p>
    </div>
  );
}

function MoviesGrid({ movies, onToggleFavorites, isFavorites }) {
  return (
    <div className="w-11/12 mx-auto my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {movies.map((movie) => (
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

function Home({
  loading,
  error,
  movies,
  onToggleFavorites,
  isFavorites,
  page,
  totalPages,
  onPageChange,
}) {
  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!movies?.length) return <EmptyState />;

  return (
    <>
      <MoviesGrid
        movies={movies}
        onToggleFavorites={onToggleFavorites}
        isFavorites={isFavorites}
      />
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </>
  );
}

export default Home;
