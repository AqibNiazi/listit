import React from "react";
import { useSelector } from "react-redux";
import { languageState } from "@store/translationSlice";
const H2 = ({ children, className, onClick }) => {
  const lang = useSelector(languageState);
  return (
    <h2 className={`${lang==="en"?"font-Montserrat":"font-Tajawal"} ${className}`} onClick={onClick}>
      {children}
    </h2>
  );
};

export default H2;
