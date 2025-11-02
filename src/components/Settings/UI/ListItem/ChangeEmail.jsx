import React, { useState, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil } from "@fortawesome/free-solid-svg-icons";
import { Form, TextBox, Button, AlertTriangle } from "@UI";
import useTranslate from "@hooks/useTranslate";
import { useSelector } from "react-redux";
import { languageState } from "@store/translationSlice";
const ChangeEmail = ({ label, value }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const changeEmail = (e) => {
    e.preventDefault();
    console.log("email", email);
    setEmail("");
  };

  return (
    <Fragment>
      <li
        className={`${
          isOpen === true ? "mb-0" : "mb-4"
        } flex justify-between items-center px-4 py-2 bg-lightGray rounded`}
      >
        <div className="font-semibold">
          {label}
          {" : "}{" "}
          <span className={`font-normal ${lang === "en" ? "ml-2" : "mr-2"}`}>
            {value}
          </span>
        </div>
        <button
          className="bg-white px-2 py-1 rounded outline-none focus:outline-none"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
        >
          <FontAwesomeIcon
            icon={faPencil}
            className={`text-primary ${lang === "en" ? "pr-2" : "pl-2"}`}
          />
          {t("edit")}
        </button>
      </li>
      {isOpen && (
        <div
          className={`${
            isOpen === true ? "mb-4" : "mb-0"
          }  transition-all duration-500 ease-in-out opacity-100 transform scale-100 border border-t-0 border-gray-700  rounded-b-md`}
        >
          <div className="flex flex-col justify-center  px-8 py-6">
            <div className="flex flex-col md:flex-row justify-center items-center bg-lightGray px-4 py-2 bg- mb-4 rounded">
              <AlertTriangle
                className="w-6 h-6 md:mr-4 mb-2 md:mb-0"
                strokeWidth="2"
                strokeColor="#A2B615"
              />
              <p className="text-primary font-normal text-sm text-center">
                "For security reasons, changing your email address requires an
                SMS confirmation from a valid UAE mobile number."
              </p>
            </div>
            <Form
              className="flex flex-col md:flex-row items-center max-w-full"
              onSubmit={changeEmail}
            >
              <TextBox
                className="w-full max-w-full md:max-w-sm  md:mr-4 rounded placeholder:text-gray-400 text-md mb-4 md:mb-0"
                label="Email Address"
                type="email"
                name="useremail"
                id="useremail"
                placeholder="Enter Your Email"
                variant="outlined"
                size="small"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Button
                type="submit"
                className="bg-primary text-white cursor-pointer w-full md:max-w-40  py-1.5 rounded font-Montserrat text-lg font-semibold"
              >
                Change Email
              </Button>
            </Form>
          </div>
        </div>
      )}
    </Fragment>
  );
};

export default ChangeEmail;
