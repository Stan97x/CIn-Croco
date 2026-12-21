import GenreList from "../Constant/GenreList";
import MovieList from "./MovieList";
import React, { useEffect, useState } from "react";

const GenreMovieList = () => {
  return (
    <div>
      {GenreList.genere.map(
        (item, index) =>
          index <= 4 && (
            <div key={item.id} className="p-8 px-8 md:px16">
              <h2 className="text-white text-[20px] font-bold">{item.name}</h2>
              <MovieList genreId={item.id} index_={index} />
            </div>
          ),
      )}
    </div>
  );
};

export default GenreMovieList;
