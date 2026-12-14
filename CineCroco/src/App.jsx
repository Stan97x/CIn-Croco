import { useState } from "react";
import Header from "./assets/Components/Header";
import Slider from "./assets/Components/Slider";

const App = () => {
  const [count, Setcount] = useState(0);
  return (
    <div className="bg-green-900">
      <Header />
      <Slider />
    </div>
  );
};

export default App;
