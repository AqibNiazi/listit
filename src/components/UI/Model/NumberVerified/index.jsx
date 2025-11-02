import React, { useEffect } from "react";
import { Button, Cross, Card, H2 } from "@UI";
import { Wrapper } from "../UI";
import { lock } from "@Asset";
import { useDispatch } from "react-redux";
import { fetchUserData } from "@store/loginSlice";
import useTranslate from "@hooks/useTranslate";
const NumberVerified = ({ closeModel, buttonText }) => {
  const { t } = useTranslate();
  const dispatch = useDispatch();
  const handleButton = () => {
    if (buttonText.toLowerCase() === "okay") {
      closeModel();
    }
  };
  useEffect(() => {
    dispatch(fetchUserData());
  }, [dispatch]);
  return (
    <Card
      closeModel={closeModel}
      className="w-full sm:max-w-md mx-4 rounded-md"
    >
      <Cross closeModel={closeModel} className="p-3" />
      <Wrapper className="max-w-sm mx-auto mb-4 px-4">
        <H2 className="font-bold text-xl mb-4">{t("verify_your_number")}</H2>

        <div className="flex justify-center w-24 mb-4">
          <img src={lock} alt="lock icon" className="w-full h-full" />
        </div>
        <p className="text-center mb-4 font-Montserrat">
          {t("verify_number_msg")}
        </p>

        <Button
          type="button"
          onClick={handleButton}
          className="mx-4 bg-primary text-white cursor-pointer py-1.5 rounded font-Montserrat text-lg font-semibold  mb-4"
        >
          {t("okay")}
        </Button>
      </Wrapper>
    </Card>
  );
};

export default NumberVerified;
