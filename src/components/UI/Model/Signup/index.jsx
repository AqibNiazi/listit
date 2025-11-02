import React, { useState } from "react";
import * as yup from "yup";
import {
  H2,
  BackCross,
  Card,
  Form,
  Button,
  TextBox,
  PasswordField,
  Loader,
} from "@UI";
import { useFormik } from "formik";
import { Wrapper, TermsAndConditions } from "../UI";
import { closeSignupModel, openLoginModel } from "@store/modelSlice";
import { useDispatch, useSelector } from "react-redux";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import toast from "react-hot-toast";
import { setEmail } from "@store/authSlice";
import useTranslate from "@hooks/useTranslate"; //(import hook)
import { languageState } from "@store/translationSlice";
const Signup = ({ openModel }) => {
  const dispatch = useDispatch();
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const [showMessage, setShowMessage] = useState("");
  const closeSignupModalFunc = () => {
    dispatch(closeSignupModel());
  };

  const goBack = () => {
    dispatch(closeSignupModel());
    dispatch(openLoginModel());
  };

  const passwordRegex =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&.,])[A-Za-z\d@$!%*#?&.,]{8,}$/;
  const signupSchema = yup.object().shape({
    name: yup.string().required(`${t("username_required")}`),
    email: yup
      .string()
      .email(`${t("error_valid_email")}`)
      .required(`${t("email_required")}`),
    password: yup
      .string()
      .min(8, `${t("password_length_error")}`)
      .matches(passwordRegex, `${t("error_password")}`)
      .required(`${t("password_required")}`),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("password"), null], `${t("password_match")}`)
      .required(`${t("confirm_password_required")}`),
  });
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
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      gender: "",
      dob: "",
      nationality: "",
    },
    validationSchema: signupSchema,
    onSubmit: async (values, actions) => {
      try {
        const response = await clientBaseURL.post(
          clientEndPoints.signup,
          values
        );
        if (response.status >= 200 && response.status < 300) {
          dispatch(setEmail(values.email));
          toast.success(
            lang === "en" ? response?.data?.message : response?.data?.message_ar
          );
          // Clear input fields after successful submission
          actions.resetForm();
          closeSignupModalFunc(); // Close the modal upon successful addition
          openModel();
        }
        // Handle response or success message
      } catch (error) {
        if (error?.response) {
          console.error(error?.response?.data?.error);
          setShowMessage(
            lang === "en"
              ? error?.response?.data?.message
              : error?.response?.data?.message_ar
          );
        }
      }
    },
  });

  return (
    <Card
      closeModel={closeSignupModalFunc}
      className="w-full sm:max-w-md mx-4 rounded-md"
    >
      <BackCross
        closeModel={closeSignupModalFunc}
        goBack={goBack}
        className="p-3"
      />
      <Wrapper className="mb-4">
        <H2 className="text-2xl font-semibold mb-6 ">{t("create_account")}</H2>
        <Form onSubmit={handleSubmit} className="max-w-xs">
          {showMessage && (
            <div className="w-full bg-red-300 bg-opacity-20 font-Montserrat text-center font-normal text-sm text-red-500 py-2 px-4 mb-4 rounded">
              <p className="capitalize"> {showMessage}</p>
            </div>
          )}
          <TextBox
            className="w-full rounded placeholder:text-gray-400 placeholder:font-Montserrat"
            type="text"
            name="name"
            id="name"
            placeholder={t("your_name")}
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            errors={errors.name}
            touched={touched.name}
            language={lang}
          />
          <TextBox
            className="w-full rounded placeholder:text-gray-400 text-base placeholder:font-Montserrat"
            type="text"
            name="email"
            id="email"
            placeholder={t("email_address")}
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            errors={errors.email}
            touched={touched.email}
            language={lang}
          />
          <PasswordField
            className="w-full rounded placeholder:text-gray-400 text-base placeholder:font-Montserrat"
            placeholder={t("password")}
            name="password"
            id="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            errors={errors.password}
            touched={touched.password}
            language={lang}
          />
          <PasswordField
            className="w-full rounded placeholder:text-gray-400 text-base placeholder:font-Montserrat"
            placeholder={t("confirm_password")}
            name="confirmPassword"
            id="confirmPassword"
            value={values.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            errors={errors.confirmPassword}
            touched={touched.confirmPassword}
            language={lang}
          />
          <Button
            type="submit"
            className={`bg-primary text-white cursor-pointer py-3 rounded font-Montserrat text-lg font-semibold box-border mb-4`}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="flex justify-center items-center">
                <Loader width={"30px"} height={"30px"} color="white" />
              </div>
            ) : (
              `${t("sign_up")}`
            )}
          </Button>
        </Form>
        <TermsAndConditions className="mb-4" />
      </Wrapper>
    </Card>
  );
};

export default Signup;
