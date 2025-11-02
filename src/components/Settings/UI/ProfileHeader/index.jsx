import React, { useState, useEffect } from "react";
import { languageState } from "@store/translationSlice";
import { useSelector } from "react-redux";
import { faAngleLeft, faAngleRight, FontAwesomeIcon } from "@Asset";
import useTranslate from "@hooks/useTranslate";
const ProfileHeader = ({ heading, detail, className }) => {
  const { t } = useTranslate();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);
  const lang = useSelector(languageState);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <div
      className={`flex items-center h-44 bg-lightGray rounded-md mb-4 ${className} `}
    >
      <div
        className={`w-full ${
          isMobile
            ? "flex flex-col items-center"
            : `${lang === "en" ? "pl-5" : "pr-5"}`
        } `}
      >
        <p className="text-xl sm:text-2xl font-bold mb-4 text-secondary">
          {heading}
        </p>
        <p className="flex items-center text-lg sm:text-2xl font-bold mb-4 ">
          <span className="text-secondary ">{t("homepage")}</span>
          <FontAwesomeIcon
            icon={lang === "en" ? faAngleRight : faAngleLeft}
            className="w-5 h-5 text-secondary mx-2"
          />
          <span className="text-primary">{detail}</span>
        </p>
      </div>
    </div>
  );
};

export default ProfileHeader;
