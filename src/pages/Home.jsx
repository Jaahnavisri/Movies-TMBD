import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]); // safe default
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load popular movies initially
  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        setLoading(true);
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies || []); // fallback empty array
        setError(null);
      } catch (err) {
        console.error(err);
        setError("⚠️ Failed to load popular movies. Check your API key.");
        setMovies([]); // clear movies if error
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  // Handle search
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;

    setLoading(true);
    try {
      const searchResults = await searchMovies(searchQuery);
      setMovies(searchResults || []); // fallback
      setError(null);
    } catch (err) {
      console.error(err);
      setError("⚠️ Failed to search movies.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      {/* Search Form */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {/* Error */}
      {error && <div className="error-message">{error}</div>}

      {/* Loading / Movies / Empty States */}
      {loading ? (
        <div className="loading">Loading...</div>
      ) : movies && movies.length > 0 ? (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      ) : (
        !error && <div className="no-movies">No movies found.</div>
      )}
    </div>
  );
}

export default Home;
