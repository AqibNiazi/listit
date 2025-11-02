import React from "react";
import { useSelector } from "react-redux";
import { languageState } from "@store/translationSlice";
const H1 = ({ children, className, onClick }) => {
  const lang = useSelector(languageState);
  return (
    <h1 className={`${lang==="en"?"font-Montserrat":"font-Tajawal"} ${className}`} onClick={onClick}>
      {children}
    </h1>
  );
};

export default H1;
