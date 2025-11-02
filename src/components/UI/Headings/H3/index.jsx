import React from "react";
import { useSelector } from "react-redux";
import { languageState } from "@store/translationSlice";
const H3 = ({ children, className, onClick }) => {
  const lang = useSelector(languageState);
  return (
    <h3 className={`${lang==="en"?"font-Montserrat":"font-Tajawal"} ${className}`} onClick={onClick}>
      {children}
    </h3>
  );
};

export default H3;
