import React from "react";
import { languageState } from "@store/translationSlice";
import { useSelector } from "react-redux";
const AuthButton = ({ children, text, onClick, className }) => {
  const language = useSelector(languageState);
  return (
    <button
      className={`flex items-center bg-white font-medium text-secondary focus:outline-none box-border max-w-md ${className}`}
      onClick={onClick}
    >
      {children}
      <span>{text}</span>
    </button>
  );
};

export default AuthButton;
