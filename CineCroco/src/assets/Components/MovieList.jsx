import React, { useEffect, useState } from "react";
import GbobalApi from "../Services/GbobalApi";
import MovieCard from "./MovieCard";

const MovieList = ({ genreId }) => {
  //Permet de stocker la liste des films récupérés depuis TMDB.
  const [movieList, setMovieList] = useState([]);
  //- Au chargement du composant, la requête API est exécutée.
  // Si genreId change, la requête est relancée.
  useEffect(() => {
    GetMovieByGenre();
  }, []);

  const GetMovieByGenre = () => {
    GbobalApi.GetMovieById(genreId).then((resp) => {
      // console.log(resp.data.results)
      setMovieList(resp.data.results);
    });
  };

  return (
    <div className="flex overflow-x-auto gap-8 scrollbar-none">
      {movieList.map((item, index) => (
        <MovieCard key={item.id} movie={item} />
      ))}
    </div>
  );
};

export default MovieList;
