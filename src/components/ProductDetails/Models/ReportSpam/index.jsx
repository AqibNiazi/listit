import React, { useEffect, useState } from "react";
import { FontAwesomeIcon, faCheck } from "@Asset";
import { H3, Card, Form, RadioGroup, Button, Back, Cross } from "@UI";
import { useDispatch, useSelector } from "react-redux";
import DisplayAlert from "../../../../admin/utilities/Generaic functions/DisplayAlert";
import { clientBaseURL } from "../../../../api/constants";
import Loader from "../../../UI/Loader";
import { Input } from "antd";
import { useParams } from "react-router-dom";
import { setReportAdDataReducer } from "../../../../store/reportAdSlice";
import { setReportedAdsData } from "../../../../store/loginSlice";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";
import { getTranslatedValueWithAr, getTranslatedValue, TimeAgo } from "@helper";
const { TextArea } = Input;


const ReportSpam = ({ closeModel, goBack }) => {



  const lang = useSelector(languageState);
  const { t } = useTranslate();
  const modelText = useSelector((state) => state.adsModel.modelText);
  const [spamKind, setSpamKind] = useState("");
  const [spamMsg, setSpamMsg] = useState("");
  const [areFieldsFilled, setAreFieldFilled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState();


  const radioValues = [t("commercial"), t("offensive"), t("irrelevant"), t("other")];


  const params = useParams();
  const dispatch = useDispatch();
  useEffect(() => {
    if (spamKind && spamMsg) {
      setAreFieldFilled(true);
    } else {
      setAreFieldFilled(false);
    }
  }, [spamMsg, spamKind]);
  useEffect(() => {
    const routeString = params['*']
    const routePart = routeString.split('/')
    const lastElement = routePart.pop();
    setRoute(lastElement)

  }, [params]);

  const HandleReportAd = async () => {

    if (!areFieldsFilled) return;
    if (!route) return;
    setLoading(true);
    try {
      let token = localStorage.getItem("token");
      let body = {
        data: {
          adId: route,
          report: {
            type: modelText?.ReportType,
            priority: modelText?.ReportPriority,
            message: spamMsg,
            kind: spamKind,
          },
        },
      };

      let result = await clientBaseURL.post("/api/vehicles/report-ad", body, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (result?.status === 201) {
        DisplayAlert(201, result?.data?.message);
        dispatch(setReportedAdsData(result?.data?.data));

        dispatch(setReportAdDataReducer(result?.data?.data));
      }
    } catch (error) {
      DisplayAlert("", error);
    } finally {
      setLoading(false);
      closeModel();
    }
  };
  return (
    <Card className="mx-4 sm:max-w-md rounded-md p-4" closeModel={closeModel}>
      <div className="flex justify-center items-center relative mb-4">
        <Back onClick={goBack} className="absolute left-0 text-lg" />
        <H3 className="font-semibold text-lg text-secondary sm:text-xl">
          {t("report_this_listing")}
        </H3>
        <Cross closeModel={closeModel} className="absolute right-0 text-lg" />
      </div>
      <div className="mx-2">
        <div className="flex justify-between items-center border border-[#EBEBEB] p-2 mb-4 rounded-md">
          <span className="font-Montserrat text-lg font-semibold text-secondary">
            {getTranslatedValueWithAr(lang, modelText, "ReportType")}
          </span>
          <FontAwesomeIcon icon={faCheck} className=" text-primary" />
        </div>
        <Form className="mb-4">
          <H3 className="font-semibold text-lg mb-4">
            {t("what_kind_of")} {getTranslatedValueWithAr(lang, modelText, "ReportType")} {t("is_it")}
          </H3>
          <RadioGroup
            values={radioValues}
            className="flex flex-col"
            setRadioData={setSpamKind}
          />
          <p className="text-sm font-normal text-tertiary">
            {t("please_tell_us_why_you_believe_this_is")} {getTranslatedValueWithAr(lang, modelText, "ReportType")}
          </p>
          <TextArea
            className="border border-[#A6A6A6] rounded-md mb-4 focus:border-primary focus:outline-none"
            onChange={(e) => setSpamMsg(e.target.value)}
            rows={4}
          />
          <p className="text-center text-base font-semibold text-tertiary mb-2">
            {/* {t("you_have_chosen_to_Report_this_as")} {getTranslatedValueWithAr(lang, modelText, "ReportType")}. */}
            {t("you_have_chosen_to_report_this_as")} {getTranslatedValueWithAr(lang, modelText, "ReportType")}.
          </p>
          <Button
            className={
              areFieldsFilled
                ? "bg-primary text-white cursor-pointer py-3 rounded font-Montserrat text-lg font-semibold box-border mb-4"
                : "bg-gray-200 text-gray-400 cursor-not-allowed py-3 rounded font-Montserrat text-lg font-semibold box-border mb-4"
            }
            onClick={HandleReportAd}
          >
            {!loading ? t("submit_report") : t("wait...")}
          </Button>
        </Form>
      </div>
    </Card>
  );
};

export default ReportSpam;
