import { Link, useLocation } from 'react-router-dom';
import { useMovieContext } from '../context/MovieContext';

function Navbar() {
  const { favourites } = useMovieContext();
  const location = useLocation();

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>🎬 CineAI</Link>
      <div style={styles.links}>
        <Link
          to="/"
          style={{
            ...styles.link,
            color: location.pathname === '/' ? '#e84545' : '#ffffffaa'
          }}
        >
          Home
        </Link>
        <Link
          to="/favourites"
          style={{
            ...styles.link,
            color: location.pathname === '/favourites' ? '#e84545' : '#ffffffaa'
          }}
        >
          ❤️ Favourites
          {favourites.length > 0 && (
            <span style={styles.badge}>{favourites.length}</span>
          )}
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: '#0d0d1a',
    padding: '0 24px',
    height: '56px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    borderBottom: '1px solid #ffffff18'
  },
  logo: {
    color: '#e84545',
    fontSize: '20px',
    fontWeight: 'bold',
    textDecoration: 'none'
  },
  links: { display: 'flex', gap: '24px' },
  link: {
    textDecoration: 'none',
    fontSize: '15px',
    position: 'relative'
  },
  badge: {
    background: '#e84545',
    color: '#fff',
    borderRadius: '10px',
    padding: '1px 6px',
    fontSize: '11px',
    marginLeft: '6px'
  }
};

export default Navbar;