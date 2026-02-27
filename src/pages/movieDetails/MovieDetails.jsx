import { useParams, useNavigate } from "react-router-dom";
import { NoImage } from "../../assets";
import { Calendar, Star, Heart, X } from "lucide-react";

function MovieDetails({ movies, onToggleFavorites, isFavorites, favorites }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const movieData =
    movies.find((mv) => mv.id === Number(id)) ||
    favorites.find((fav) => fav.id === Number(id));

  if (!movieData) {
    return (
      <div className="w-full h-screen flex items-center justify-center text-white text-xl">
        <p>Movie not found.</p>
      </div>
    );
  }

  const posterUrl = movieData.poster_path
    ? `https://image.tmdb.org/t/p/w500${movieData.poster_path}`
    : NoImage;

  const favorited = isFavorites(movieData.id);

  return (
    <>
      <div className="w-full min-h-screen flex items-center justify-center px-6 py-10">
        <div className="w-11/12 max-w-4xl flex flex-col md:flex-row gap-10 text-white">
          <div className="flex-shrink-0">
            <img
              src={posterUrl}
              alt={movieData.title}
              className="w-72 rounded-xl shadow-lg object-cover"
            />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold capitalize">{movieData.title}</h2>

            <p className="text-gray-400 text-sm flex items-center justify-start gap-2">
              <Calendar className="text-white" />
              {movieData.release_date || "N/A"}
            </p>

            <p className="text-gray-400 font-semibold flex items-center justify-start gap-2">
              <Star className="fill-amber-300 text-amber-300" />{" "}
              {movieData.vote_average?.toFixed(1) || "N/A"} / 10
            </p>

            <p className="text-gray-300 leading-relaxed">
              {movieData.overview || "No overview available."}
            </p>

            <div className="flex gap-4 mt-4">
              <button
                onClick={() => navigate(-1)}
                className="px-5 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-all duration-300"
              >
                ← Back
              </button>

              <button
                onClick={() => onToggleFavorites(movieData)}
                className={`px-5 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                  favorited
                    ? "bg-red-600 hover:bg-red-500"
                    : "bg-pink-700 hover:bg-pink-600"
                }`}
              >
                {favorited ? (
                  <X className="text-white" />
                ) : (
                  <Heart className="text-white" />
                )}
                {favorited ? "Remove from Favorites" : "Add to Favorites"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MovieDetails;
