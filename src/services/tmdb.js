const API_KEY = "40ee398c267f412563fa9b524f952a84";
const BASE = "https://api.themoviedb.org/3";

export const fetchPopular = async (page = 1) => {
  const res = await fetch(`${BASE}/movie/popular?api_key=${API_KEY}&page=${page}`);
  const data = await res.json();
  return data;
};

export const fetchMovie = async (id) => {
  const res = await fetch(`${BASE}/movie/${id}?api_key=${API_KEY}`);
  const data = await res.json();
  return data;
};

export const searchMovies = async (query, page = 1) => {
  const res = await fetch(`${BASE}/search/movie?api_key=${API_KEY}&query=${query}&page=${page}`);
  const data = await res.json();
  return data;
};