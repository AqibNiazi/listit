import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { ChangeLanguage } from "@store/translationSlice";
import { languageState } from "@store/translationSlice";

const LanguageList = ({ title, languages }) => {
  const lang = useSelector(languageState);

  const dispatch = useDispatch();

  const SetLanguage = (languageName) => {
    if (languageName === "english") {
      localStorage.setItem("language", "en");
      dispatch(ChangeLanguage("en"));
    } else if (languageName === "العربية") {
      localStorage.setItem("language", "ar");
      dispatch(ChangeLanguage("ar"));
    } else {
      localStorage.setItem("language", "en");
      dispatch(ChangeLanguage("en"));
    }
  };
  return (
    <div className="flex flex-col justify-start  mx-4 xl:mx-2">
      <h5 className="mb-2.5 font-Montserrat text-secondary font-semibold text-lg">
        {title}
      </h5>
      <ul className="mb-0 list-none">
        {/* {languages.map((language, index) => ( */}
        <li
          // key={index}
          className="font-Montserrat font-normal text-secondary hover:text-primary my-1"
        >
          <span
            className="hover:text-primary cursor-pointer"
            onClick={() =>
              SetLanguage(lang === "ar" ? languages[1] : languages[0])
            }
          >
            {lang === "ar" ? languages[1] : languages[0]}
          </span>
        </li>
        {/* ))} */}
      </ul>
    </div>
  );
};

export default LanguageList;
