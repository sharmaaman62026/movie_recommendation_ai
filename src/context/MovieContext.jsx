import { createContext, useContext, useState } from 'react';

const MovieContext = createContext();

export function MovieProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  const addFavourite = (movie) => {
    if (!favourites.find(f => f.id === movie.id)) {
      setFavourites(prev => [...prev, movie]);
    }
  };

  const removeFavourite = (id) => {
    setFavourites(prev => prev.filter(f => f.id !== id));
  };

  const isFavourite = (id) => {
    return !!favourites.find(f => f.id === id);
  };

  return (
    <MovieContext.Provider value={{
      favourites,
      addFavourite,
      removeFavourite,
      isFavourite
    }}>
      {children}
    </MovieContext.Provider>
  );
}

// Custom hook
export function useMovieContext() {
  return useContext(MovieContext);
}