import React, {  useState } from "react";
import { save_search } from "@Asset";
import { clientBaseURL, clientEndPoints } from "@api/constants";

import { H2, Card, Cross } from "@UI";
import { Input, Form } from "antd";
import { bodyDataForSummaryState } from "@store/adsDataSlice";
import { useSelector } from "react-redux";
import HandleErrorMsg from "../../../helper/HandleErrorMsd";
import {Loader} from "@UI";
import { Checkbox } from "antd";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";

const SearchModel = ({ closeModel, handleDoneClick }) => {
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const [loading, setLoading] = useState(false);
  const bodyDataForSummary = useSelector(bodyDataForSummaryState);
  const adsSummaryData = useSelector((state) => state?.adsData?.adsSummary);
  // useEffect(() => {
  //   console.log("adspictures", adsSummaryData)

  // }, [adsSummaryData])

  const handleSubmit = async (e) => {
    if (loading) return;
    setLoading(true);
    let token = localStorage.getItem("token");
    const headers = {
      Authorization: `Bearer ${token}`,
    };

    let filtersDataFromBody = Object.entries(bodyDataForSummary?.data);
    let preparedbody = [];
    if (filtersDataFromBody?.length === 0) return;
    filtersDataFromBody?.forEach((items, index) => {
      preparedbody.push(`${items[0]}:${items[1] ? items[1] : ""}`);
      if (filtersDataFromBody?.length - 1 !== index) {
        preparedbody.push("~");
      }
    });
    let body = {
      Searchterms: {
        Name: e?.Name,
        Value: preparedbody?.join(""),
        NotifyEmail: e?.NotifyEmail,
        NotifyMobile: false,
        Pictures: "",
      },
      IsSave: true,
    };
    try {
      let result = await clientBaseURL.put(clientEndPoints.saveSearch, body, {
        headers,
      });
      if (result.status === 201) {
        HandleErrorMsg(201, result?.data?.message);
      }
    } catch (error) {
      HandleErrorMsg("", error);
    } finally {
      setLoading(false);

      handleDoneClick();
      closeModel();
    }
  };

  return (
    <Card className="mx-4 max-w-lg rounded-md" closeModel={closeModel}>
      <Cross closeModel={closeModel} />
      <img src={save_search} className="mx-auto mb-6" alt="save search Icon" />
      <H2 className="font-normal text-lg text-secondary sm:text-2xl text-center mb-6">
        {t("search_saved!")}
      </H2>
      <p className="text-center font-normal text-lg text-tertiary font-Montserrat mb-6">
        {t("access_your_saved_searches_from_the_top_navigation")}
      </p>
      <hr className="mb-6" />
      <Form onFinish={handleSubmit} className="px-4">
        <Form.Item
          name={"Name"}
          rules={[{ required: true, message: t("search_name_is_required") }]}
          className="w-full"
        >
          <Input
            name="Name"
            placeholder={t("name_your_search")}
            className="w-full mb-2 p-2"
          />
        </Form.Item>

        <div className="flex items-center mb-6">
          <Form.Item
            name="NotifyEmail"
            initialValue={false}
            valuePropName="checked"
            className="p-0 m-0"
          >
            <Checkbox />
          </Form.Item>

          <label
            htmlFor="search-checkbox"
            className="ms-2 text-sm font-medium text-gray-500"
          >
            {t("email_me_when_ads_match_this_search")}
          </label>
        </div>
        <hr className="mb-6" />
        <div className="flex justify-end mb-6">
          <button
            className="rounded-md border border-black px-6 py-2"
            onClick={closeModel}
          >
            {t("cancel")}
          </button>
          <button
            className={`${
              lang === "ar" ? "mr-2" : ""
            } rounded-md ml-2 border border-primary bg-primary px-6  py-2 text-white flex gap-[5px] items-center`}
            type="submit"
          >
            {t("save")}{" "}
            {loading && <Loader width="14" height="14" color={"white"} />}
          </button>
        </div>
      </Form>
    </Card>
  );
};

export default SearchModel;
