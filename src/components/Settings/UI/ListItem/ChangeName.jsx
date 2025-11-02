import React, { useState, Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil } from "@fortawesome/free-solid-svg-icons";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import { useFormik } from "formik";
import { nameSchema } from "@/schema";
import { fetchUserData } from "@store/loginSlice";
import toast from "react-hot-toast";
import { Form, TextBox, Button } from "@UI";
import { useDispatch, useSelector } from "react-redux";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
const ChangeName = ({ label, value }) => {
  const dispatch = useDispatch();
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const [isOpen, setIsOpen] = useState(false);
  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    isSubmitting,
  } = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
    },
    validationSchema: nameSchema,
    onSubmit: async (values, actions) => {
      try {
        const token = localStorage.getItem("token");
        const response = await clientBaseURL.patch(
          clientEndPoints.updateProfile,
          {
            name: `${values.firstName} ${values.lastName}`,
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
          actions.resetForm();
          setIsOpen(false);
        }
      } catch (error) {
        if (error?.response) {
          toast.error(
            error?.response?.data?.error || error?.response?.data?.message
          );
        }
      }
    },
  });

  return (
    <Fragment>
      <li
        className={`${
          isOpen === true ? "mb-0" : "mb-4"
        } flex justify-between items-center px-4 py-2 bg-lightGray rounded`}
      >
        <div className="font-semibold">
          {label}
          {" : "}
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
            className={`text-primary ${lang === "en" ? "md:pr-2" : "md:pl-2"}`}
          />
          <span className="hidden md:inline-block"> {t("edit")}</span>
        </button>
      </li>
      {isOpen && (
        <div
          className={`${
            isOpen === true ? "mb-4" : "mb-0"
          }  transition-all duration-500 ease-in-out opacity-100 transform scale-100 border border-t-0 border-gray-700  rounded-b-md`}
        >
          <Form
            className="flex flex-col md:flex-row  py-6 px-8 max-w-full"
            onSubmit={handleSubmit}
          >
            <TextBox
              className="w-full max-w-full md:max-w-sm rounded placeholder:text-gray-400 text-md md:mr-4 mb-4 md:mb-0"
              type="text"
              name="firstName"
              id="firstName"
              placeholder={`${t("first_name")}`}
              variant="outlined"
              size="small"
              value={values.firstName}
              errors={errors.firstName}
              touched={touched.firstName}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <TextBox
              className="w-full max-w-full md:max-w-sm rounded placeholder:text-gray-400 text-md md:mr-4 mb-4 md:mb-0"
              type="text"
              name="lastName"
              id="lastName"
              placeholder={`${t("last_name")}`}
              variant="outlined"
              size="small"
              value={values.lastName}
              errors={errors.lastName}
              touched={touched.lastName}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <Button
              type="submit"
              className="bg-primary text-white cursor-pointer w-full md:max-w-40 h-10  py-1.5 rounded font-Montserrat text-lg font-semibold md:mr-4 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {t("change_name")}
            </Button>
          </Form>
        </div>
      )}
    </Fragment>
  );
};

export default ChangeName;
