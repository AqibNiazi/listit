import React from "react";
import { FontAwesomeIcon, faAngleLeft, faAngleRight } from "@Asset";

export const LeftArrows = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="absolute top-1/2 left-2 transform -translate-y-1/2 z-10 bg-slate-100 hover:bg-slate-300 rounded-full px-2 py-1"
    >
      <FontAwesomeIcon
        icon={faAngleLeft}
        className="text-secondary w-3 h-3 font-semibold"
      />
      {/* Your left arrow icon here */}
    </button>
  );
};

export const RightArrows = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="absolute top-1/2 right-2 transform -translate-y-1/2 z-10 bg-slate-100 hover:bg-slate-300 rounded-full px-2 py-1"
    >
      {/* Your right arrow icon here */}
      <FontAwesomeIcon
        icon={faAngleRight}
        className="text-secondary w-3 h-3 font-semibold"
      />
    </button>
  );
};
