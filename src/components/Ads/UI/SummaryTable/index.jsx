import React from "react";
import { H2 } from "@UI";
import { useNavigate } from "react-router-dom";
import { languageState } from "@store/translationSlice";
import { useSelector } from "react-redux";
import useTranslate from "@hooks/useTranslate";
import { numberWithCommas } from "@helper";
import dayjs from "dayjs";
const SummaryTable = ({ adsSummary, className }) => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();
  const navigate = useNavigate();
  const tableData = adsSummary.map((item) => ({
    label: lang === "en" ? item.name : item.name_ar,
    value: lang === "en" ? item.value : item.value_ar,
  }));
  console.log("Table Data", tableData);
  const editForm = () => {
    navigate("/ads-menu/vin-number/ads-summary");
  };
  return (
    <div
      className={`relative overflow-x-auto w-full bg-[#ECECEC] p-4 rounded-md ${className}`}
    >
      <div className=" flex justify-between w-full">
        <H2 className="font-semibold text-lg md:font-bold md:text-xl font-Montserrat">
          {t("listing_summary")}
        </H2>
        {/* <H2
          className="font-semibold text-lg md:font-bold md:text-xl text-primary cursor-pointer"
          onClick={editForm}
        >
          Edit
        </H2> */}
      </div>
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 ">
        <tbody>
          {tableData.map((item, index) => (
            <tr key={index}>
              <th
                scope="row"
                className={`max-w-60 py-2 font-normal  text-sm md:text-base font-Montserrat text-secondary ${
                  lang == "en" ? "mr-2" : "ml-2"
                }`}
              >
                {item?.label}
              </th>
              <td className="py-2 font-semibold  text-sm md:text-base font-Montserrat text-secondary">
                {item?.label?.toLowerCase() === "year" || item?.label === "سنة"
                  ? dayjs(String(item?.value)).format("YYYY")
                  : item?.label.toLowerCase() === "price" ||
                    item?.label === "سعر"
                  ? `${numberWithCommas(item?.value)} ${t("aed")}`
                  : item?.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SummaryTable;
