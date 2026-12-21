import React from "react";
const Image = "https://image.tmdb.org/t/p/original";

const LMovieCard = ({ movie }) => {
  return (
    <section className="hover:scale-110 transition-all duration-150 ease-in">
      <img
        src={Image + movie.backdrop_path}
        className="w-[110px] md:w-[200px] rounded-lg hover:border-[3px] border-gray-400 
        cursor-pointer"
      />
      <h2 className="text-white w-[110px] md:w-[200px] mt-2">{movie.title}</h2>
    </section>
  );
};

export default LMovieCard;
