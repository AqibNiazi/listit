// Cross.jsx
import React from "react";
import { FontAwesomeIcon, faTimes } from "@Asset";

const Cross = ({ closeModel, className }) => {
  return (
    <div
      className={`text-right cursor-pointer ${className}`}
      onClick={closeModel}
    >
      <FontAwesomeIcon
        icon={faTimes}
        className="w-5 h-5 cursor-pointer hover:bg-gray-200 rounded-full p-1.5"
      />
    </div>
  );
};

export default Cross;
