import React, { useState } from "react";
import toast from "react-hot-toast";
import { vincard } from "@Asset";
import {
  H1,
  H2,
  H3,
  Button,
  Logo,
  Image,
  Container,
  Form,
  TextBox,
  VinModel,
} from "@UI";
import Wrapper from "../../UI/Wrapper";
import useTranslate from "@hooks/useTranslate"; //(import hook)
import { languageState } from "@store/translationSlice";
import { useNavigate } from "react-router-dom";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import { setVinData } from "@store/adsSlice";
import { useDispatch, useSelector } from "react-redux";
import { Input } from "antd";

const VinNumber = () => {
  const [vinNumber, setVinNumber] = useState("");
  const [isAdsModelOpen, setisAdsModelOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { t } = useTranslate();
  const language = useSelector(languageState);
  const openModel = () => {
    setisAdsModelOpen(true);
  };
  const closeModel = () => {
    setisAdsModelOpen(false);
  };
  const handleForm = () => {
    dispatch(setVinData({}));
    navigate("/ads-menu/vin-number/ads-summary");
  };
  const handleAutoFill = async (e) => {
    e.preventDefault();
    try {
      const response = await clientBaseURL.get(clientEndPoints.vinNumber, {
        params: {
          vin: vinNumber,
        },
      });

      // Redirect if status is 200
      if (response.status === 200) {
        dispatch(setVinData(response.data)); // Dispatch the action with fetched data
        navigate("/ads-menu/vin-number/ads-summary");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message);
    }
  };
  return (
    <Container className="flex justify-center">
      <Wrapper className="my-8 w-full max-w-md mx-4">
        <Logo className="w-20" />
        <H1 className="font-semibold md:font-bold text-lg text-secondary md:text-2xl  mb-6 text-center">
          {t("autofill_from_vin")}
        </H1>
        <h2
          className="text-primary font-normal font-Montserrat text-sm md:text-lg mb-6 text-center cursor-pointer"
          onClick={openModel}
        >
          {t("get_vin")}
        </h2>
        <Image
          src={vincard}
          alt="vincard"
          className="w-full flex justify-center mb-6"
        />
        <Form
          className="flex flex-col items-center mx-4"
          onSubmit={handleAutoFill}
        >
          <Input
            placeholder={t("enter_vin")}
            type="text"
            name="vinNumber"
            variant="outlined"
            size="large"
            id="vinNumber"
            className="w-full mb-6 rounded-md"
            value={vinNumber}
            onChange={(e) => setVinNumber(e.target.value)}
          />
          <H3 className="mb-6 text-base md:text-lg text-secondary">
            {t("number_show_on_ad")}
          </H3>
          <Button
            className="max-w-md mb-6 bg-primary py-3 rounded-md text-white font-medium text-lg"
            type="submit"
          >
            {t("autofill_car_details")}
          </Button>
        </Form>

        <H2
          className="text-primary font-Montserrat font-semibold text-lg cursor-pointer mb-4"
          onClick={handleForm}
        >
          {t("fill_detail_manually")}
        </H2>
      </Wrapper>
      {isAdsModelOpen && <VinModel closeModel={closeModel} />}
    </Container>
  );
};

export default VinNumber;
