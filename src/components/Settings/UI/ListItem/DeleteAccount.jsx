import React, { useState, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil } from "@fortawesome/free-solid-svg-icons";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import toast from "react-hot-toast";
import { fetchUserData } from "@store/loginSlice";
import { Button } from "@UI";
import { useDispatch, useSelector } from "react-redux";
import { userLoggedOut } from "@store/loginSlice";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
const DeleteAccount = ({ label, value }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const dispatch = useDispatch();
  const deleteAccount = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const response = await clientBaseURL.patch(
        clientEndPoints.updateProfile,
        {
          IsActive: false,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.status >= 200 && response.status < 300) {
        dispatch(fetchUserData());
        toast.success(response?.data?.message);
        localStorage.removeItem("token");
        dispatch(userLoggedOut());
        setIsOpen(false);
      }
    } catch (error) {
      if (error?.response) {
        toast.error(
          error?.response?.data?.error || error?.response?.data?.message
        );
      }
    }
  };
  return (
    <Fragment>
      <li
        className={`${
          isOpen === true ? "mb-0" : "mb-4"
        } flex justify-between items-center px-4 py-2 bg-lightGray rounded`}
      >
        <div className="font-semibold">
          {label}: <span className="font-normal ml-2">{value}</span>
        </div>
        <button
          className="flex items-center bg-white px-2 py-2 md:py-1 rounded outline-none focus:outline-none"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
        >
          <FontAwesomeIcon
            icon={faPencil}
            className={`text-primary ${lang === "en" ? "md:pr-2" : "md:pl-2"}`}
          />
          <span className="hidden md:inline-block"> {t("edit")}</span>
        </button>
      </li>
      {isOpen && (
        <div
          className={`${
            isOpen === true ? "mb-8" : "mb-0"
          }  transition-all duration-500 ease-in-out opacity-100 transform scale-100 border border-t-0 border-gray-700  rounded-b-md`}
        >
          <div className="flex flex-col md:flex-row items-center  px-8 py-6 rounded">
            <p className="text-secondary font-medium text-center text-lg md:mr-4 mb-4 md:mb-0 font-Montserrat">
              {t("sure_to_delete")}
            </p>
            <Button
              type="button"
              className={
                "w-full md:max-w-40  bg-primary border border-primary text-white cursor-pointer  py-1.5 rounded font-Montserrat text-lg font-semibold md:mr-4 mb-4 md:mb-0"
              }
              onClick={(e) => deleteAccount(e)}
            >
              {t("confirm")}
            </Button>
            <Button
              type="button"
              className={
                "w-full md:max-w-40  bg-white border border-secondary  cursor-pointer text-secondary  py-1.5 rounded font-Montserrat text-lg font-semibold md:mr-4 mb-4 md:mb-0"
              }
              onClick={() => setIsOpen(false)}
            >
              {t("cancel")}
            </Button>
          </div>
        </div>
      )}
    </Fragment>
  );
};

export default DeleteAccount;
