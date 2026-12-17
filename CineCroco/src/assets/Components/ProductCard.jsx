import React from "react";

import Disney from "../Images/disney.png";
import Marvel from "../Images/marvel.png";
import Pixar from "../Images/pixar.png";
import StarW from "../Images/starwar.png";
import DragonZ from "../Images/dragonz.png";

import Vdisney from "../Video/disney.mp4";
import Vdragon from "../Video/Dragonz.mp4";
import Vpixar from "../Video/pixar.mp4";
import VMarvel from "../Video/marvel.mp4";
import VStarWars from "../Video/star-wars.mp4";

const ProductCard = () => {
  const list = [
    { id: 1, image: Disney, video: Vdisney },
    { id: 2, image: Marvel, video: VMarvel },
    { id: 3, image: Pixar, video: Vpixar },
    { id: 4, image: StarW, video: VStarWars },
    { id: 5, image: DragonZ, video: Vdragon },
  ];

  return (
    <div className="flex gap-2 md:gap-5 p-2 px-5 md:px-16 ">
      {list.map((item) => (
        <div
          key={item.id}
          className="border-[2px] border-gray-800 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer relative shadow-xl shadow-gray-900"
        >
          <video
            src={item.video}
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-0 rounded-md z-0 opacity-0 hover:opacity-50"
          />
          <img src={item.image} className="w-full z-[1]" />
        </div>
      ))}
    </div>
  );
};

export default ProductCard;
