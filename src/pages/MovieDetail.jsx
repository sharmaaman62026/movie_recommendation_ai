import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getMovieDetails, getSimilarMovies, getPosterUrl } from '../services/tmdb';
import { useMovieContext } from '../context/MovieContext';
import MovieCard from '../components/MovieCard';

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie]   = useState(null);
  const [similar, setSimilar] = useState([]);
  const { addFavourite, removeFavourite, isFavourite } = useMovieContext();

  useEffect(() => {
    getMovieDetails(id).then(setMovie);
    getSimilarMovies(id).then(setSimilar);
    window.scrollTo(0, 0);
  }, [id]);

  if (!movie) return (
    <div style={{ color:'#fff', textAlign:'center', padding:'80px' }}>
      Loading...
    </div>
  );

  const saved = isFavourite(movie.id);

  return (
    <div style={{ background: '#0a0a14', minHeight: '100vh', color: '#fff' }}>

      {/* Back button */}
      <div style={{ padding: '20px 24px' }}>
        <button
          onClick={() => navigate(-1)}
          style={styles.backBtn}
        >
          ← Back
        </button>
      </div>

      {/* Movie Info */}
      <div style={styles.detailWrap}>
        <img
          src={getPosterUrl(movie.poster_path)}
          alt={movie.title}
          style={styles.poster}
        />
        <div style={styles.info}>
          <h1 style={styles.title}>{movie.title}</h1>
          <div style={styles.tags}>
            {movie.genres?.map(g => (
              <span key={g.id} style={styles.tag}>{g.name}</span>
            ))}
          </div>
          <p style={styles.meta}>
            ⭐ {movie.vote_average?.toFixed(1)} &nbsp;|&nbsp;
            📅 {movie.release_date?.slice(0,4)} &nbsp;|&nbsp;
            ⏱️ {movie.runtime} min
          </p>
          <p style={styles.overview}>{movie.overview}</p>
          <button
            style={{ ...styles.favBtn, ...(saved ? styles.favBtnSaved : {}) }}
            onClick={() => saved ? removeFavourite(movie.id) : addFavourite(movie)}
          >
            {saved ? '✓ Saved to Favourites' : '❤️ Add to Favourites'}
          </button>
        </div>
      </div>

      {/* Similar Movies */}
      {similar.length > 0 && (
        <div style={{ padding: '0 24px 40px' }}>
          <h2 style={{ marginBottom: '16px' }}>🎬 Similar Movies</h2>
          <div style={styles.grid}>
            {similar.map(m => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  backBtn: {
    background: 'transparent',
    border: '1px solid #ffffff33',
    color: '#fff',
    padding: '8px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px'
  },
  detailWrap: {
    display: 'flex',
    gap: '32px',
    padding: '0 24px 40px',
    flexWrap: 'wrap'
  },
  poster: {
    width: '240px',
    borderRadius: '12px',
    objectFit: 'cover'
  },
  info: { flex: 1, minWidth: '280px' },
  title: { fontSize: '28px', marginBottom: '12px' },
  tags: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' },
  tag: {
    background: '#ffffff15',
    border: '1px solid #ffffff22',
    borderRadius: '20px',
    padding: '4px 12px',
    fontSize: '13px'
  },
  meta: { color: '#f5c518', marginBottom: '16px' },
  overview: { color: '#ffffffbb', lineHeight: '1.8', marginBottom: '24px' },
  favBtn: {
    padding: '12px 28px',
    background: 'transparent',
    border: '2px solid #e84545',
    color: '#e84545',
    borderRadius: '10px',
    fontSize: '15px',
    cursor: 'pointer'
  },
  favBtnSaved: { background: '#e84545', color: '#fff' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
    gap: '16px'
  }
};

export default MovieDetail;