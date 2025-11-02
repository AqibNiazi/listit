import React, { useState } from "react";
import * as yup from "yup";
import { Wrapper } from "../UI";
import toast from "react-hot-toast";
import { H2, Button, Form, Card, BackCross, TextBox, Loader } from "@UI";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import { useFormik } from "formik";
import { setEmail } from "@store/authSlice";
import { useDispatch, useSelector } from "react-redux";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
const ForgetPassword = ({ closeModel, goBack, openModel }) => {
  const dispatch = useDispatch();
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const [showMessage, setShowMessage] = useState("");
  const verifyEmailSchema = yup.object().shape({
    email: yup
      .string()
      .email(`${t("error_valid_email")}`)
      .required(`${t("email_required")}`),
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
    },
    validationSchema: verifyEmailSchema,
    onSubmit: async (values, actions) => {
      try {
        const response = await clientBaseURL.post(clientEndPoints.resendOTP, {
          email: values.email,
        });
        if (response.status >= 200 && response.status < 300) {
          dispatch(setEmail(values.email));
          toast.success(
            lang === "en" ? response?.data?.message : response?.data?.message_ar
          );
          actions.resetForm();
          openModel();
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
    },
  });

  return (
    <Card
      closeModel={closeModel}
      className="w-full sm:max-w-md mx-4 rounded-md"
    >
      <BackCross closeModel={closeModel} goBack={goBack} className="p-3" />
      <Wrapper className="mx-auto max-w-sm mb-4">
        <H2 className="text-2xl font-semibold mb-6 ">{t("forget_password")}</H2>
        <p className="text-sm font-normal text-secondary font-Montserrat text-center   mb-4">
          {t("create_new_password")}
        </p>
        <Form onSubmit={handleSubmit} className="max-w-sm">
          {showMessage && (
            <div className="w-full bg-red-300 bg-opacity-20 font-Montserrat text-center font-normal text-sm text-red-500 py-2 px-4 mb-4 rounded">
              <p className="capitalize">{showMessage}</p>
            </div>
          )}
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
          <p className="text-sm font-normal text-secondary font-Montserrat text-center  mb-4">
            {t("link_reset_password")}
          </p>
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
              `${t("send_verification_code")}`
            )}
          </Button>
        </Form>
      </Wrapper>
    </Card>
  );
};

export default ForgetPassword;
