import React, { useState, useEffect } from "react";
import { safety } from "@Asset";
import { Cross, Card, Form, H2, Button, Loader } from "@UI";
import toast from "react-hot-toast";
import Wrapper from "../UI/Wrapper";
import { useDispatch, useSelector } from "react-redux";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import { setNumber } from "@store/authSlice";
import { MuiTelInput, matchIsValidTel } from "mui-tel-input";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
const SafetyModel = ({ closeModel, openModel }) => {
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const dispatch = useDispatch();
  const [phone, setPhone] = useState("");
  const [showMessage, setShowMessage] = useState("");
  const [fieldsFilled, setFieldsFilled] = useState(false);
  const email = useSelector((state) => state?.auth?.email);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const Identifier = setTimeout(() => {
      const isValidMobileNumber = phone.replace(/\D/g, "").length === 12;
      setFieldsFilled(isValidMobileNumber);
    }, 500);

    return () => {
      clearTimeout(Identifier);
    };
  }, [phone]);

  const handleChange = (newValue) => {
    matchIsValidTel(newValue, {
      onlyCountryies: ["AE", "PK"], // optional,
      excludedCountryies: [], // optional
      continents: ["EU"], // optional
    }); // true | false
    setPhone(newValue);
  };
  const handleSubmit = async (e) => {
    let newNumber = phone.replace(/\D/g, "");
    let numberWithPlus = `+${newNumber}`;
    e.preventDefault();
    setLoading(true);
    try {
      const response = await clientBaseURL.post(clientEndPoints.verifyNumber, {
        email: email,
        number: numberWithPlus,
      });
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          lang === "en" ? response?.data?.message : response?.data?.message_ar
        );
        dispatch(setNumber(numberWithPlus));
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

  return (
    <Card className="w-full sm:max-w-md mx-4 rounded-md">
      <Cross closeModel={closeModel} className="p-3" />
      <Wrapper className="max-w-sm mx-auto mb-4">
        <div className="flex justify-center w-36">
          <img src={safety} alt="safety icon" className="w-full h-full" />
        </div>
        <H2 className="font-semibold text-2xl mb-4 font-Montserrat text-secondary">
          {t("safety_first")}
        </H2>
        <p className="text-center font-Montserrat text-tertiary  mb-4">
          {t("safety_first_statement")}
        </p>
        <Form onSubmit={handleSubmit} className="max-w-xs">
          {showMessage && (
            <div className="w-full bg-red-300 bg-opacity-20 font-Montserrat text-center font-normal text-sm text-red-500 py-2 px-4 mb-4 rounded">
              <p className="capitalize">{showMessage}</p>
            </div>
          )}
          <MuiTelInput
            className="w-full rounded placeholder:text-gray-400 placeholder:font-Montserrat mb-4"
            name="phone"
            id="phone"
            variant="outlined"
            focusOnSelectCountry
            onlyCountries={["AE", "PK"]}
            defaultCountry="AE" // Set UAE as default country
            size="small"
            label={t("phone_number")}
            value={phone}
            onChange={handleChange}
            style={{ marginBottom: "1rem" }}
            onCountryChange={(e, selectedCountry) => {
              e.preventDefault(); // Prevent default behavior (closing the model)
              handleChange(phone, selectedCountry); // Call handleChange with selected country
            }}
          />

          <Button
            type="submit"
            className={`${
              fieldsFilled
                ? "bg-primary text-white cursor-pointer"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            } py-2 rounded font-Montserrat text-base font-medium box-border mb-4`}
            disabled={!fieldsFilled || loading} // Disable button if fields are not filled
          >
            {loading ? (
              <div className="flex justify-center items-center">
                <Loader width={"30px"} height={"30px"} color="white" />
              </div>
            ) : (
              t("send_verification_code")
            )}
          </Button>
        </Form>
        <p className="text-tertiary mb-4 font-normal font-Montserrat nor text-base text-center">
          {t("need_help_contact")}{" "}
          <span className="text-primary cursor-pointer">
            {t("customer_support")}
          </span>
        </p>
      </Wrapper>
    </Card>
  );
};

export default SafetyModel;
