import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MovieProvider } from './context/MovieContext';
import Navbar      from './components/Navbar';
import Home        from './pages/Home';
import MovieDetail from './pages/MovieDetail';
import Favourites  from './pages/Favourites';

function App() {
  return (
    <MovieProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/movie/:id"  element={<MovieDetail />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="*"           element={<h2 style={{color:'#fff',textAlign:'center',padding:'80px'}}>404 — Page Not Found</h2>} />
        </Routes>
      </BrowserRouter>
    </MovieProvider>
  );
}

export default App;