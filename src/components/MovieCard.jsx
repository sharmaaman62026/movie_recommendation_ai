import { useNavigate } from 'react-router-dom';
import { useMovieContext } from '../context/MovieContext';

function MovieCard({ movie }) {
  const navigate = useNavigate();
  const { addFavourite, removeFavourite, isFavourite } = useMovieContext();

  const movieId = movie.imdbID || movie.id;
  const saved = isFavourite(movieId);

  // Poster check
  const posterUrl =
    movie.Poster && movie.Poster !== 'N/A'
      ? movie.Poster
      : 'https://placehold.co/500x750?text=No+Poster';

  return (
    <div
      style={styles.card}
      onClick={() => navigate(`/movie/${movieId}`)}
    >
      <img
        src={posterUrl}
        alt={movie.Title || 'Movie'}
        style={styles.poster}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = 'https://placehold.co/500x750?text=No+Poster';
        }}
      />
      <div style={styles.info}>
        <p style={styles.title}>{movie.Title}</p>
        <div style={styles.meta}>
          <span style={styles.rating}>
            ⭐ {movie.imdbRating !== 'N/A' ? movie.imdbRating : '?'}
          </span>
          <span style={styles.year}>{movie.Year}</span>
        </div>
        <button
          style={{ ...styles.btn, ...(saved ? styles.btnSaved : {}) }}
          onClick={(e) => {
            e.stopPropagation();
            saved ? removeFavourite(movieId) : addFavourite(movie);
          }}
        >
          {saved ? '✓ Saved' : '+ Favourite'}
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#1c1c2e',
    borderRadius: '12px',
    overflow: 'hidden',
    cursor: 'pointer',
    border: '1px solid #ffffff11',
    transition: 'transform 0.2s',
  },
  poster: {
    width: '100%',
    height: '260px',
    objectFit: 'cover',
    display: 'block',
    background: '#0d0d1a',
  },
  info: { padding: '12px' },
  title: {
    color: '#fff',
    fontSize: '13px',
    fontWeight: 'bold',
    margin: '0 0 6px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  meta: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px',
  },
  rating: { color: '#f5c518', fontSize: '12px' },
  year:   { color: '#ffffff66', fontSize: '12px' },
  btn: {
    width: '100%',
    padding: '6px',
    background: 'transparent',
    border: '1px solid #e84545',
    color: '#e84545',
    borderRadius: '8px',
    fontSize: '12px',
    cursor: 'pointer',
  },
  btnSaved: {
    background: '#e84545',
    color: '#fff',
  },
};

export default MovieCard;
