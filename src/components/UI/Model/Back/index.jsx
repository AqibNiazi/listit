import React from "react";
import { FontAwesomeIcon, faArrowLeft } from "@Asset";

const Back = ({ onClick, className }) => {
  return (
    <div
      className={`text-right cursor-pointer font-Montserrat ${className}`}
      onClick={onClick}
    >
      <FontAwesomeIcon
        icon={faArrowLeft}
        className="cursor-pointer font-Montserrat hover:bg-gray-200 rounded-full p-2"
      />
    </div>
  );
};

export default Back;
