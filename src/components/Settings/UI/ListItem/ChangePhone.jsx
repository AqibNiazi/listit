import React, { useState, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil } from "@fortawesome/free-solid-svg-icons";
import useTranslate from "@hooks/useTranslate";
import { useSelector } from "react-redux";
import { languageState } from "@store/translationSlice";
const ChangePhone = ({ label, value, isVerified, openModel }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const handleEditClick = () => {
    if (isVerified) {
      openModel();
    } else {
      setIsOpen(!isOpen);
    }
  };

  return (
    <Fragment>
      <li className="flex justify-between items-center px-4 py-2 bg-lightGray rounded mb-4">
        <div className="font-semibold">
          {label}
          {" : "}
          <span
            className={`font-normal ${lang === "en" ? "ml-2" : "mr-2"}`}
            dir="ltr"
          >
            {value}
          </span>
        </div>
        <button
          className="bg-white px-2 py-1 rounded outline-none focus:outline-none"
          type="button"
          onClick={handleEditClick}
        >
          <FontAwesomeIcon
            icon={faPencil}
            className={`text-primary ${lang === "en" ? "md:pr-2" : "md:pl-2"}`}
          />
          <span className="hidden md:inline-block"> {t("edit")}</span>
        </button>
      </li>
    </Fragment>
  );
};

export default ChangePhone;
