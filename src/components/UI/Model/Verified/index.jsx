import React from "react";
import { Button, Cross, Card, H2 } from "@UI";
import { Wrapper } from "../UI";
import { lock } from "@Asset";
import useTranslate from "@hooks/useTranslate";
const VerifiedModel = ({
  closeModel,
  heading,
  paragraph,
  buttonText,
  openModel,
}) => {
  const { t } = useTranslate();
  const handleButton = () => {
    if (buttonText.toLowerCase() === "login") {
      openModel();
    } else {
      closeModel();
    }
  };
  return (
    <Card
      closeModel={closeModel}
      className="w-full sm:max-w-md mx-4 rounded-md"
    >
      <Cross closeModel={closeModel} className="p-3" />
      <Wrapper className="max-w-sm mx-auto mb-4 px-4">
        <H2 className="font-normal text-2xl text-secondary mb-4 font-Montserrat ">
          {heading}
        </H2>

        <div className="flex justify-center w-24 mb-4 rounded">
          <img src={lock} alt="lock icon" className="w-full h-full" />
        </div>
        <p className="text-center  font-Montserrat font-normal text-base mb-4">
          {paragraph}
        </p>

        <Button
          type="button"
          onClick={handleButton}
          className="mx-4 bg-primary text-white cursor-pointer py-1.5 rounded font-Montserrat text-lg font-semibold  mb-4"
        >
          {t("login")}
        </Button>
      </Wrapper>
    </Card>
  );
};

export default VerifiedModel;
