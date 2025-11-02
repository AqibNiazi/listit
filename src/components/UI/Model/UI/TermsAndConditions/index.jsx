import React from "react";
import { Link } from "react-router-dom";

import { useSelector } from "react-redux";
import useTranslate from "@hooks/useTranslate"; //(import hook)
import { languageState } from "@store/translationSlice";

const TermsAndConditions = ({ className }) => {
  const { t } = useTranslate();
  const language = useSelector(languageState);
  return (
    <div
      className={`flex flex-col text-sm w-full text-center font-Montserrat text-tertiary break-words ${className}`}
    >
      <span>
        {t("signup_agree")}
        <Link
          to={"/term-of-use"}
          target="_blank"
          className={`font-medium text-primary ${
            language === "ar" ? "pr-1" : "pl-1"
          }`}
        >
          {t("terms_and_conditions")}
        </Link>
      </span>
      <span>
        {t("and")}
        <Link
          to={"/privacy-policy"}
          target="_blank"
          className={`${
            language === "ar" ? "pr-1" : "pl-1"
          } font-medium text-primary`}
        >
          {t("privacy_policy")}
        </Link>
      </span>
    </div>
  );
};

export default TermsAndConditions;
