import React from "react";
import { FontAwesomeIcon, faArrowLeft, faArrowRight, faTimes } from "@Asset";
import { useSelector } from "react-redux";
import { languageState } from "@store/translationSlice";
const BackCross = ({ closeModel, goBack, className }) => {
  const language = useSelector(languageState);
  return (
    <div className={`flex justify-between text-lg ${className}`}>
      {language === "ar" ? (
        <FontAwesomeIcon
          icon={faArrowRight} // Use the arrow right icon for Arabic
          onClick={goBack}
          className="cursor-pointer font-Montserrat hover:bg-gray-200 rounded-full p-1.5"
        />
      ) : (
        <FontAwesomeIcon
          icon={faArrowLeft} // Use the arrow left icon for other languages
          onClick={goBack}
          className="cursor-pointer font-Montserrat hover:bg-gray-200 rounded-full p-1.5"
        />
      )}
      <FontAwesomeIcon
        icon={faTimes}
        onClick={closeModel}
        className="cursor-pointer font-Montserrat hover:bg-gray-200 rounded-full p-1.5"
      />
    </div>
  );
};

export default BackCross;
