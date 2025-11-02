import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { homeStatusState, setHomeStatus } from "@store/homeSearchStatusSlice";

function FilterButton({ text, count }) {
  const dispatch = useDispatch();
  const homeStatus = useSelector(homeStatusState);
  const HandleHomeStatusBtn = () => {
    dispatch(setHomeStatus(text));
  };
  return (
    <div
      className={
        text === homeStatus
          ? "bg-primary px-4 py-1  rounded-2xl  text-center font-semibold  text-sm"
          : "px-4 py-1  rounded-2xl  text-center font-semibold  text-sm"
      }
      onClick={HandleHomeStatusBtn}
    >
      <button>
        {text} {text !== "All" && `(${count || 0})`}
      </button>
    </div>
  );
}

export default FilterButton;
