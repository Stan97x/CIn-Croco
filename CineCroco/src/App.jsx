import { useState } from "react";
import Header from "./assets/Components/Header";
import Slider from "./assets/Components/Slider";
import ProductCard from "./assets/Components/ProductCard";
import GenreMovieList from "./assets/Components/GenreMovieList";

const App = () => {
  const [count, Setcount] = useState(0);
  return (
    <div className="">
      <Header />
      <Slider />
      <ProductCard />
      <GenreMovieList />
    </div>
  );
};

export default App;
