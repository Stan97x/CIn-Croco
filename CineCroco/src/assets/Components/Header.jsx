import React from "react";
import Logo from "../Images/Logo.png";
import {
  HiHome,
  HiMagnifyingGlass,
  HiStar,
  HiPlayCircle,
  HiTv,
} from "react-icons/hi2";
import { HiPlus, HiDotsVertical } from "react-icons/hi";

const Header = () => {
  return (
    <div>
      <img src={Logo} className="w-[80px] md:w-[115px] object-cover" />
    </div>
  );
};

export default Header;
