import { useState } from "react";
import Header from "./assets/Components/Header";

const App = () => {
  const [count, Setcount] = useState(0);
  return (
    <div className="bg-green-900">
      <Header />
    </div>
  );
};

export default App;
