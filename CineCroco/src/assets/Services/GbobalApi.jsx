import axios from "axios";

const movieUrl = "https://api.themoviedb.org/3";
const api_key = "5962710e37824cae410e1b44478d5670";

const GetTopMovie = axios.get(
  `${movieUrl}/trending/all/day?api_key=${api_key}`,
);
const GetMovieById = (id) =>
  axios.get(`${movieUrl}/discover/movie?api_key=${api_key}&with_genres=${id}`);
export default { GetTopMovie, GetMovieById };
