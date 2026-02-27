import { NoImage } from "../../assets";
import { useNavigate } from "react-router-dom";

function MovieCard({ movie, onToggleFavorites, isFavorites }) {
  const navigate = useNavigate();
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : NoImage;
  return (
    <>
      <div className="w-full h-96 rounded-xl shadow-lg overflow-hidden group relative">
        <img
          src={posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-105 duration-300 ease-in-out transition-all"
        />
        <div className="absolute inset-0 flex flex-col gap-5 items-center justify-center bg-black/70 opacity-0 group-hover:opacity-100 duration-300 ease-in-out transition-all">
          <h2 className="text-white text-xl font-semibold capitalize">
            {movie.title}
          </h2>
          <p className="text-white text-lg">
            {movie.release_date ? movie.release_date.substring(0, 4) : "N/A"}
          </p>
          <div className="flex items-center justify-center gap-5">
            <button
              onClick={() => navigate(`/movie/${movie.id}`)}
              className="px-3 py-1.5 rounded-lg outline-none cursor-pointer border-none active:scale-105 duration-300 ease-in-out transition-all bg-indigo-500 text-white"
            >
              Details
            </button>
            <button
              onClick={() => onToggleFavorites()}
              className={`px-3 py-1.5 rounded-lg outline-none cursor-pointer border-none active:scale-105 duration-300 ease-in-out transition-all ${isFavorites ? "bg-red-600" : "bg-pink-500"}  text-white`}
            >
              {isFavorites ? "Remove" : "favorites"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default MovieCard;
