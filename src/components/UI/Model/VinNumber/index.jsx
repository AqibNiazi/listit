import React from "react";
import { Wrapper } from "../UI";
import { vincar, vincard } from "@Asset";
import { Image, H2, H3, Cross, Card } from "@UI";
import useTranslate from "@hooks/useTranslate"; //(import hook)
const VinModel = ({ closeModel }) => {
  const { t } = useTranslate();
  return (
    <Card
      closeModel={closeModel}
      className="relative w-full max-w-md mx-4 rounded-md"
    >
      <Cross
        closeModel={closeModel}
        className="absolute right-[5px] top-[5px] p-1.5 sm:p-0 text-secondary"
      />
      <Wrapper className="mb-4 max-w-sm mx-auto mt-8">
        <H2 className="font-normal text-lg  sm:font-bold sm:text-2xl text-center mb-4">
          {t("get_vin")}
        </H2>
        <H3 className="text-sm sm:text-md  text-center mb-4 font-normal text-tertiary">
          {t("chassis_info_statement")}
        </H3>
        <H2 className="text-xl font-semibold mb-4">{t("where_find")}</H2>
        <H3 className="text-sm sm:text-md mb-4 text-left sm:text-center font-normal text-tertiary">
          {t("on_vehicle_registration")}
        </H3>
        <Image src={vincard} alt="vincard" className="mb-4 max-w-xs" />
        <H3 className="text-sm sm:text-md  text-center mb-4 font-normal text-tertiary">
          {t("vehicle_windshield")}
        </H3>
        <Image src={vincar} className="flex justify-center max-w-[14rem]" />
      </Wrapper>
    </Card>
  );
};

export default VinModel;
