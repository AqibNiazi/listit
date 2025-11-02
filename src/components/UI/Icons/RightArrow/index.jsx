import React from "react";
import { languageState } from "@store/translationSlice";
import { useSelector } from "react-redux";
const RightArrow = ({ className, strokeColor, strokeWidth }) => {
  const language = useSelector(languageState);
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ direction: language === "ar" ? "rtl" : "ltr" }}
    >
      <path
        d={language === "ar" ? "M15 20L7 12L15 4" : "M9 20L17 12L9 4"}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default RightArrow;
