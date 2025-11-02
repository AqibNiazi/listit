import React, { useState } from "react";
import toast from "react-hot-toast"; // Import toast
import * as yup from "yup";
import { useSelector } from "react-redux";
import { Wrapper } from "../UI";
import { useFormik } from "formik";
import { H2, Form, Cross, Card, Button, PasswordField } from "@UI";
import { clientBaseURL, clientEndPoints } from "@api/constants";

import useTranslate from "@hooks/useTranslate";
const ResendPasswordForm = ({ closeModel, openModel }) => {
  const { t } = useTranslate();
  const [showError, setShowError] = useState("");
  const [showMessage, setShowMessage] = useState("");
  const email = useSelector((state) => state?.auth?.email);
  const passwordRegex =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&.,])[A-Za-z\d@$!%*#?&.,]{8,}$/;
  const resetPasswordSchema = yup.object().shape({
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
      password: "",
      confirmPassword: "",
    },
    validationSchema: resetPasswordSchema,
    onSubmit: async (values, actions) => {
      try {
        const response = await clientBaseURL.post(
          clientEndPoints.resetPassword,
          {
            email: email,
            password: values.password,
            confirm_password: values.confirmPassword,
          }
        );

        if (response.status >= 200 && response.status < 300) {
          toast.success(response?.data?.message);
          actions.resetForm();
          openModel();
        }
      } catch (error) {
        if (error?.response) {
          setShowError(error?.response?.data?.error);
          setShowMessage(error?.response?.data?.message);
        }
      }
    },
  });
  return (
    <Card
      closeModel={closeModel}
      className="w-full sm:max-w-md mx-4 rounded-md"
    >
      <Cross closeModel={closeModel} className="p-3" />
      <Wrapper className="mb-4">
        <H2 className="text-2xl font-semibold mb-6 ">
          {t("reset_account_password")}
        </H2>
        <Form onSubmit={handleSubmit} className="max-w-sm">
          {(showError || showMessage) && (
            <div className="w-full bg-red-300 bg-opacity-20 font-Montserrat text-center font-normal text-sm text-red-500 py-2 px-4 mb-4 rounded">
              <p className="capitalize"> {showMessage}</p>
              <p className="capitalize"> {showError}</p>
            </div>
          )}
          <PasswordField
            className="w-full rounded placeholder:text-gray-400 text-md"
            placeholder={t("enter_new_password")}
            name="password"
            id="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            errors={errors.password}
            touched={touched.password}
          />
          <PasswordField
            className="w-full rounded placeholder:text-gray-400 text-md"
            placeholder={t("confirm_password")}
            name="confirmPassword"
            id="confirmPassword"
            value={values.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            errors={errors.confirmPassword}
            touched={touched.confirmPassword}
          />
          <Button
            type="submit"
            className={`bg-primary text-white cursor-pointer py-3 rounded font-Montserrat text-lg font-semibold box-border mb-4`}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving Password" : `${t("save_password")}`}
          </Button>
        </Form>
      </Wrapper>
    </Card>
  );
};

export default ResendPasswordForm;
