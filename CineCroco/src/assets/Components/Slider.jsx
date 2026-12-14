import React, { useEffect, useState } from "react";
import GbobalApi from "../Services/GbobalApi";
const Image = "https://image.tmdb.org/t/p/original";

const Slider = () => {
  const [movieList, SetMovieList] = useState([]);
  // permet de synchroniser le composant avec TMBD (système extèrieur)
  useEffect(() => {
    GetTopMovie();
  }, []);

  // récupère les films de l'api TMBD
  const GetTopMovie = () => {
    GbobalApi.GetTopMovie.then((resp) => {
      console.log(resp.data.results);
      SetMovieList(resp.data.results);
    });
  };
  return (
    <div className="flex overflow-x-auto w-full px-16 py-4">
      {movieList.map((item, index) => (
        <img
          key={item.id}
          src={Image + item.backdrop_path}
          className="min-w-full h-[310px] object-cover object-left-top mr-5"
        />
      ))}
    </div>
  );
};

export default Slider;
