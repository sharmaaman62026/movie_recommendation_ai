import { useMovieContext } from '../context/MovieContext';
import MovieCard from '../components/MovieCard';
import { useNavigate } from 'react-router-dom';

function Favourites() {
  const { favourites } = useMovieContext();
  const navigate = useNavigate();

  return (
    <div style={{ background:'#0a0a14', minHeight:'100vh', padding:'24px', color:'#fff' }}>
      <h1 style={{ marginBottom:'20px' }}>
        ❤️ My Favourites
        <span style={styles.badge}>{favourites.length} saved</span>
      </h1>

      {favourites.length === 0 ? (
        <div style={styles.empty}>
          <p>No favourites yet!</p>
          <button style={styles.btn} onClick={() => navigate('/')}>
            Browse Movies →
          </button>
        </div>
      ) : (
        <div style={styles.grid}>
          {favourites.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  badge: {
    background: '#e8454520',
    color: '#e84545',
    fontSize: '14px',
    padding: '3px 12px',
    borderRadius: '20px',
    marginLeft: '12px'
  },
  empty: { textAlign: 'center', padding: '80px', color: '#ffffff66' },
  btn: {
    marginTop: '16px',
    background: '#e84545',
    color: '#fff',
    border: 'none',
    padding: '10px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '15px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
    gap: '16px'
  }
};

export default Favourites;