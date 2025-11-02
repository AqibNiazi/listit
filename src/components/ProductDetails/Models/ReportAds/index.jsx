import React, { useEffect, useState } from "react";
import { H3, Card, Cross } from "@UI";
import { useDispatch, useSelector } from "react-redux";
import { updateModelText } from "@store/adsModelSlice";
import { clientBaseURL } from "../../../../api/constants";
import DisplayAlert from "../../../../admin/utilities/Generaic functions/DisplayAlert";
import Loader from "../../../UI/Loader";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";
import { getTranslatedValueWithAr, getTranslatedValue, TimeAgo } from "@helper";

const ReportAds = ({
  closeModel,
  openSpamModelFunc,
  openComplainModelFunc,
}) => {

  const lang = useSelector(languageState);
  const { t } = useTranslate();
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    GetReportTypeData();
  }, []);

  const GetReportTypeData = async () => {
    setLoading(true);
    try {
      let result = await clientBaseURL.get("/api/vehicles/reportconfig");
      if (result?.status === 200) {
        setData(result?.data?.data);
      }
    } catch (error) {
      DisplayAlert("", error);
    } finally {
      setLoading(false);
    }
  };

  const openModelFunc = (item) => {
    if (item?.ReportType === "Spam") {
      dispatch(updateModelText(item)); // Dispatch action to update modelText for "Spam"
      openSpamModelFunc();
    } else {
      dispatch(updateModelText(item)); // Dispatch action to update modelText for other items
      openComplainModelFunc();
    }
  };

  return (
    <Card className="mx-4 lg:max-w-md rounded-md p-4" closeModel={closeModel}>
      <div className="flex justify-center relative">
        <H3 className="font-semibold text-lg text-secondary sm:text-xl  mb-2">
          {t("report")}
        </H3>
        <Cross closeModel={closeModel} className="absolute right-0" />
      </div>
      <div className="mb-4">
        {!loading ? (
          data?.length > 0 &&
          data?.map((item, index) => (
            <div
              key={index}
              className="border-b border-gray-300 py-3 mx-2 text-secondary cursor-pointer"
              onClick={() => openModelFunc(item)} // Pass item to the function
            >
              {getTranslatedValueWithAr(lang, item, "ReportType")}

            </div>
          ))
        ) : (
          <div className="flex justify-center items-center h-[30vh]">
            <Loader width={40} height={40} />
          </div>
        )}
      </div>
    </Card>
  );
};

export default ReportAds;
