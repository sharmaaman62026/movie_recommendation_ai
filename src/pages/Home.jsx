import { useState, useEffect } from "react";
import { getPopularMovies, searchMovies } from "../services/tmdb";
import MovieCard from "../components/MovieCard";

function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch movies — query change hone pe
  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = query
          ? await searchMovies(query)
          : await getPopularMovies();
        setMovies(data);
      } catch (err) {
        setError("Movies load nahi hui. API key check karo!");
      } finally {
        setLoading(false);
      }
    };

    // Debounce — 500ms baad fetch karo
    const timer = setTimeout(fetchMovies, 500);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div style={{ background: "#0a0a14", minHeight: "100vh" }}>
      {/* Hero */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Find Your Next Favourite Movie</h1>
        <p style={styles.heroSub}>Powered by Hybrid AI Recommendation</p>
        <input
          style={styles.searchInput}
          placeholder="🔍  Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Content */}
      <div style={styles.content}>
        <h2 style={styles.sectionTitle}>
          {query ? `Results for "${query}"` : "🔥 Popular Movies"}
          <span style={styles.count}>{movies.length} movies</span>
        </h2>

        {loading && <p style={styles.msg}>Loading...</p>}
        {error && <p style={{ ...styles.msg, color: "#e84545" }}>{error}</p>}

        <div style={styles.grid}>
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID || movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  hero: {
    background: "#0d0d1a",
    padding: "48px 24px",
    textAlign: "center",
    borderBottom: "1px solid #ffffff11",
  },
  heroTitle: { color: "#fff", fontSize: "32px", margin: "0 0 8px" },
  heroSub: { color: "#ffffff66", margin: "0 0 24px" },
  searchInput: {
    width: "100%",
    maxWidth: "500px",
    padding: "12px 20px",
    background: "#1c1c2e",
    border: "1px solid #ffffff22",
    borderRadius: "30px",
    color: "#fff",
    fontSize: "15px",
    outline: "none",
  },
  content: { padding: "24px", maxWidth: "1200px", margin: "0 auto" },
  sectionTitle: {
    color: "#fff",
    fontSize: "20px",
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  count: {
    background: "#e8454520",
    color: "#e84545",
    fontSize: "13px",
    padding: "3px 10px",
    borderRadius: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
    gap: "16px",
  },
  msg: { color: "#ffffff66", textAlign: "center", padding: "40px" },
};

export default Home;
