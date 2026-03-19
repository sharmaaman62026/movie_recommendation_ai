import axios from 'axios';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com';

const api = axios.create({ baseURL: BASE_URL });

const POPULAR_LIST = [
  'Inception', 'Interstellar', 'The Dark Knight',
  'Avengers Endgame', 'Parasite', 'Dune', 'Oppenheimer',
  'The Godfather', 'Pulp Fiction', 'The Matrix',
  'Goodfellas', 'Fight Club', 'Forrest Gump', 'Joker',
  'Spider-Man', 'Top Gun Maverick'
];

const fetchByTitle = async (title) => {
  try {
    const res = await api.get('/', {
      params: { apikey: API_KEY, t: title, type: 'movie' }
    });
    if (res.data?.Response === 'True') return res.data;
    return null;
  } catch {
    return null;
  }
};

export const getPopularMovies = async () => {
  const results = await Promise.all(
    POPULAR_LIST.map(title => fetchByTitle(title))
  );
  return results.filter(Boolean);
};

export const searchMovies = async (query) => {
  try {
    const res = await api.get('/', {
      params: { apikey: API_KEY, s: query, type: 'movie' }
    });
    if (res.data?.Response === 'True') {
      // Har movie ki detail fetch karo
      const details = await Promise.all(
        res.data.Search.slice(0, 8).map(m =>
          api.get('/', {
            params: { apikey: API_KEY, i: m.imdbID }
          }).then(r => r.data)
        )
      );
      return details.filter(m => m.Response === 'True');
    }
    return [];
  } catch {
    return [];
  }
};

export const getMovieDetails = async (id) => {
  const res = await api.get('/', {
    params: { apikey: API_KEY, i: id, plot: 'full' }
  });
  return res.data;
};

export const getSimilarMovies = async (genre) => {
  try {
    const keyword = genre?.split(',')[0]?.trim() || 'Action';
    const res = await api.get('/', {
      params: { apikey: API_KEY, s: keyword, type: 'movie' }
    });
    if (res.data?.Response === 'True') return res.data.Search.slice(0, 8);
    return [];
  } catch {
    return [];
  }
};

export const getPosterUrl = (poster) => {
  if (!poster || poster === 'N/A') {
    return 'https://placehold.co/500x750?text=No+Poster';
  }
  return poster.replace('SX300', 'SX500');
};