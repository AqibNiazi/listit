import React, { useState, useEffect } from "react";
import { Form, Card, BackCross, Button, H2, Loader } from "@UI";
import toast from "react-hot-toast";
import { Wrapper, TermsAndConditions } from "../UI";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import { useSelector } from "react-redux";
import { matchIsNumeric } from "@helper";
import { MuiOtpInput } from "mui-one-time-password-input";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
const OTPInputForm = ({ openModel, closeModel, goBack }) => {
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const userEmail = useSelector((state) => state?.auth?.email);
  const [otp, setOtp] = useState("");
  const [fieldsFilled, setFieldsFilled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showMessage, setShowMessage] = useState("");
  const handleChange = (newValue) => {
    setOtp(newValue);
  };
  useEffect(() => {
    const Identifier = setTimeout(() => {
      const isValidOTP = otp.replace(/\D/g, "").length > 3;
      setFieldsFilled(isValidOTP);
    }, 500);

    return () => {
      clearTimeout(Identifier);
    };
  }, [otp]);
  const validateChar = (value) => {
    return matchIsNumeric(value);
  };
  const handleComplete = () => {};
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await clientBaseURL.post(clientEndPoints.verifyOTP, {
        email: userEmail,
        passcode: otp,
      });
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          lang === "en" ? response?.data?.message : response?.data?.message_ar
        );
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
    } finally {
      setLoading(false); // Hide loader after request completes
    }
  };
  const handleResendOTP = async () => {
    try {
      const response = await clientBaseURL.post(clientEndPoints.resendOTP, {
        email: userEmail,
      });
      if (response.status >= 200 && response.status < 300) {
        toast.success(response?.data?.message);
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
  };

  return (
    <Card
      closeModel={closeModel}
      className="w-full sm:max-w-md mx-4 rounded-md"
    >
      <BackCross closeModel={closeModel} goBack={goBack} className="p-3" />
      <Wrapper className="max-w-sm mx-auto mb-4">
        <H2 className="font-bold font-Montserrat text-secondary text-xl mb-4">
          {t("resend_otp")}
        </H2>
        <p className="text-center text-secondary font-Montserrat mb-2">
          {t("enter_verfication_code")}
        </p>
        <Form onSubmit={handleSubmit}>
          {showMessage && (
            <div className="w-full bg-red-300 bg-opacity-20 font-Montserrat text-center font-normal text-sm text-red-500 py-2 px-4 mb-4 rounded">
              <p className="capitalize"> {showMessage}</p>
            </div>
          )}
          <MuiOtpInput
            value={otp}
            onChange={handleChange}
            TextFieldsProps={(index) => ({
              placeholder: String(index),
              size: "small",
            })}
            length={5}
            onComplete={handleComplete}
            autoFocus
            style={{ marginBottom: "1rem" }} // Apply margin bottom
            validateChar={validateChar}
          />

          <Button
            type="submit"
            className={`${
              fieldsFilled
                ? "bg-primary text-white cursor-pointer"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            } py-1.5 rounded font-Montserrat text-lg font-semibold box-border mb-4`}
            disabled={!fieldsFilled || loading} // Disable button if fields are not filled
          >
            {loading ? (
              <div className="flex justify-center items-center">
                <Loader width={"30px"} height={"30px"} color="white" />
              </div>
            ) : (
              t("submit")
            )}
          </Button>
        </Form>

        <button
          className="text-primary font-semibold font-Montserrat text-lg mb-4"
          type="button"
          onClick={handleResendOTP}
        >
          {t("resend_code")}
        </button>

        <TermsAndConditions className="mb-4" />
      </Wrapper>
    </Card>
  );
};

export default OTPInputForm;
