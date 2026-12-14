import React from "react";

const HeaderItem = ({ Name, Icon }) => {
  return (
    <div className="flex items-center justify-center gap-2 text-center text-[15px] font-semibold text-white cursor-pointer hover:underline underline-offset-6 mb-2">
      <Icon className="text-xl" />
      <h2 className="">{Name}</h2>
    </div>
  );
};

export default HeaderItem;
