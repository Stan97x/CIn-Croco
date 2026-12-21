import React, { useEffect, useState, useRef } from "react";
import GbobalApi from "../Services/GbobalApi";
import MovieCard from "./MovieCard";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import LMovieCard from "./LMovieCard";
const MovieList = ({ genreId, index_ }) => {
  //Permet de stocker la liste des films récupérés depuis TMDB.
  const [movieList, setMovieList] = useState([]);
  //- Au chargement du composant, la requête API est exécutée.
  // Si genreId change, la requête est relancée.
  useEffect(() => {
    GetMovieByGenre();
  }, []);
  const elementRef = useRef(null);
  const GetMovieByGenre = () => {
    GbobalApi.GetMovieById(genreId).then((resp) => {
      // console.log(resp.data.results)
      setMovieList(resp.data.results);
    });
  };
  const SliderLeft = (element) => {
    element.scrollLeft -= 500;
  };
  const SliderRight = (element) => {
    element.scrollLeft += 500;
  };
  return (
    <div className="relative">
      <FaChevronLeft
        onClick={() => SliderLeft(elementRef.current)}
        className=" hidden md:block text-white text-[50px] absolute p-2 z-10 mt-[150px] cursor-pointer"
      />
      <FaChevronRight
        onClick={() => SliderRight(elementRef.current)}
        className="hidden md:block text-white text-[50px] absolute  mt-[150px] p-2 z-10  cursor-pointer right-0"
      />
      <div
        ref={elementRef}
        className="flex overflow-x-auto gap-8 pt-5 px-3 pb-4 scrollbar-none"
      >
        {movieList.map((item, index) => (
          <>
            {index_ % 3 == 0 ? (
              <LMovieCard movie={item} />
            ) : (
              <MovieCard key={item.id} movie={item} />
            )}
          </>
        ))}
      </div>
    </div>
  );
};

export default MovieList;
