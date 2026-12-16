import React, { useEffect, useState, useRef } from "react";
import GbobalApi from "../Services/GbobalApi";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
const Image = "https://image.tmdb.org/t/p/original";
const screenWidth = window.innerWidth;
const Slider = () => {
  const [movieList, SetMovieList] = useState([]);
  // permet de synchroniser le composant avec TMBD (système extèrieur)
  useEffect(() => {
    GetTopMovie();
  }, []);

  //ref={elementRef} associe cette référence à ta div.
  // elementRef.current permet ensuite d'accéder directement à ta div HTML.
  //permet de référencer une valeur qui n'est pas nécessaire au rendu.
  const elementRef = useRef();

  // récupère les films de l'api TMBD
  const GetTopMovie = () => {
    GbobalApi.GetTopMovie.then((resp) => {
      console.log(resp.data.results);
      SetMovieList(resp.data.results);
    });
  };
  const SliderLeft = (element) => {
    element.scrollLeft -= screenWidth - 110;
  };
  const SliderRight = (element) => {
    element.scrollLeft += screenWidth - 110;
  };
  return (
    <div>
      <FaChevronLeft
        onClick={() => SliderLeft(elementRef.current)}
        className=" hidden md:block text-white text-[30px] absolute mx-8 mt-[150px] cursor-pointer"
      />
      <FaChevronRight
        onClick={() => SliderRight(elementRef.current)}
        className="hidden md:block text-white text-[30px] absolute mx-8 mt-[150px] cursor-pointer right-0"
      />
      <div
        className="flex overflow-x-auto w-full px-16 py-4 scrollbar-none scroll-smooth"
        ref={elementRef}
      >
        {movieList.map((item, index) => (
          <img
            key={item.id}
            src={Image + item.backdrop_path}
            className="min-w-full h-[310px] object-cover object-left-top mr-5 rounded-lg hover:border-[3px] border-gray-400 transition-all duration-100 ease-in-out"
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;
