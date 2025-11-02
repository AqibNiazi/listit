import React, { useState } from "react";
import toast from "react-hot-toast";
import * as yup from "yup";

import { userLoggedOut } from "@store/loginSlice";
import { closeEmailModel, openLoginModel } from "@store/modelSlice";
import { userLoggedIn } from "@store/loginSlice";
import { TermsAndConditions, Wrapper } from "../UI";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import {
  H2,
  Form,
  BackCross,
  Card,
  Button,
  TextBox,
  PasswordField,
  Loader,
} from "@UI";
import GetFCMToken from "@utilities/GetFCMToken";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import { setEmail } from "@store/authSlice";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
import { FCMTokenState } from "@store/loginSlice";
const EmailLogin = ({
  closeModel,
  openForgetPasswordModelFunc,
  openOTPModel,
}) => {
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const FCToken = useSelector(FCMTokenState);

  const dispatch = useDispatch();
  const [showMessage, setShowMessage] = useState("");
  const passwordRegex =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&.,])[A-Za-z\d@$!%*#?&.,]{8,}$/;
  const loginSchema = yup.object().shape({
    email: yup
      .string()
      .email(`${t("error_valid_email")}`)
      .required(`${t("email_required")}`),
    password: yup
      .string()
      .min(8, `${t("password_length_error")}`)
      .matches(passwordRegex, `${t("error_password")}`)
      .required(`${t("password_required")}`),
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
      email: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: async (values, actions) => {
      values = {
        email: values?.email?.trim()?.toLowerCase(),
        password: values?.password,
        webFcmToken: FCToken || null,
      };
      try {
        const response = await clientBaseURL.post(
          clientEndPoints.login,
          values
        );

        if (response.status >= 200 && response.status < 300) {
          dispatch(setEmail(values.email));
          const { user, token } = response.data;
          localStorage.setItem("token", token);

          dispatch(userLoggedIn({ userData: user, token: token }));
          actions.resetForm();
          toast.success(
            lang === "en" ? response?.data?.message : response?.data?.message_ar
          );
          closeModel();
        }
      } catch (error) {
        console.log("Error in login", error);
        if (error?.response) {
          if (error?.response?.status === 401) {
            localStorage.removeItem("token");
            dispatch(userLoggedOut());
          }
          console.error(error?.response?.data?.error);
          setShowMessage(
            lang === "en"
              ? error?.response?.data?.message
              : error?.response?.data?.message_ar
          );
          if (error?.response?.data?.user_verification === false) {
            try {
              const response = await clientBaseURL.post(
                clientEndPoints.resendOTP,
                {
                  email: values.email,
                }
              );
              if (response.status >= 200 && response.status < 300) {
                dispatch(setEmail(values.email));
                openOTPModel();
                toast.success(
                  lang === "en"
                    ? response?.data?.message
                    : response?.data?.message_ar
                );
              }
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
          }
        }
      }
    },
  });

  const goBack = () => {
    dispatch(closeEmailModel());
    dispatch(openLoginModel());
  };
  const handleForgetPasswordModel = () => {
    dispatch(closeEmailModel());
    openForgetPasswordModelFunc();
  };
  return (
    <Card
      closeModel={closeModel}
      className="w-full sm:max-w-md mx-4 rounded-md"
    >
      <BackCross closeModel={closeModel} goBack={goBack} className="p-3" />
      <Wrapper className="mb-4">
        <H2 className="text-xl font-semibold mb-6 text-secondary font-Montserrat">
          {t("email_login")}
        </H2>

        <Form onSubmit={handleSubmit} className="max-w-sm">
          {showMessage && (
            <div className="w-full bg-red-300 bg-opacity-20 font-Montserrat text-center font-normal text-sm text-red-500 py-2 px-4 mb-4 rounded">
              <p className="capitalize"> {showMessage}</p>
            </div>
          )}
          <TextBox
            className="w-full rounded placeholder:text-gray-400 placeholder:font-Montserrat"
            type="email"
            name="email"
            id="email"
            size="medium"
            placeholder={t("email_address")}
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            errors={errors.email}
            touched={touched.email}
            language={lang}
          />
          <PasswordField
            className="w-full rounded placeholder:text-gray-400 placeholder:font-Montserrat"
            placeholder={t("password")}
            name="password"
            id="password"
            size="medium"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            errors={errors.password}
            touched={touched.password}
            language={lang}
          />
          <Button
            type="submit"
            className={`bg-primary text-white cursor-pointer py-3  rounded font-Montserrat text-lg font-semibold box-border mb-4`}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="flex justify-center items-center">
                <Loader width={"30px"} height={"30px"} color="white" />
              </div>
            ) : (
              `${t("login")}`
            )}
          </Button>

          <Button
            type="submit"
            className="font-Montserrat text-base mb-4 text-primary"
            onClick={handleForgetPasswordModel}
          >
            {t("forget_password")}
          </Button>
        </Form>
        <TermsAndConditions className="mb-4" />
      </Wrapper>
    </Card>
  );
};

export default EmailLogin;
