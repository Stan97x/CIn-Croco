import { useState } from "react";
import Logo from "../Images/Logo.png";
import { HiHome, HiMagnifyingGlass, HiStar, HiTv } from "react-icons/hi2";
import { HiPlus } from "react-icons/hi";
import HeaderItem from "./HeaderItem";
import Profil from "../Images/Profil.jpg";
import { HiDotsVertical } from "react-icons/hi";

const Header = () => {
  const [toggle, SetToggle] = useState(false);
  const menu = [
    { name: "Home", icon: HiHome },
    { name: "Search", icon: HiMagnifyingGlass },
    { name: "FilmList", icon: HiPlus },
    { name: "Favoris", icon: HiStar },
    { name: "Movie", icon: HiTv },
  ];

  return (
    <div className="flex items-center justify-between p-5">
      <div className="flex items-center gap-8">
        <img src={Logo} alt="Logo" className="w-[80px] object-cover" />
        <div className="hidden md:flex  gap-5">
          {menu.map((item) => (
            <HeaderItem
              key={item.name}
              to={item.name}
              Name={item.name}
              Icon={item.icon}
            />
          ))}
        </div>
        <div className="flex md:hidden item-center gap-6">
          {menu.map(
            (item, index) =>
              index < 2 && (
                <HeaderItem key={item.name} Name={""} Icon={item.icon} />
              ),
          )}
          <div className=" md:hidden " onClick={() => SetToggle(!toggle)}>
            <HeaderItem key={""} Icon={HiDotsVertical} />
            {toggle ? (
              <div className="absolute mt-3 bg-[#121212] border-gray-700 border-[1px] p-3 px-5 py-4">
                {menu.map(
                  (item, index) =>
                    index > 2 && (
                      <HeaderItem
                        key={item.name}
                        Name={item.name}
                        Icon={item.icon}
                        className=" cursor pointer hover:underline"
                      />
                    ),
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <img src={Profil} alt="Profil" className="w-[40px] rounded-full" />
    </div>
  );
};

export default Header;
