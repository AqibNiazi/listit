import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import myadsImg from "../../../../assets/images/myadsImg.svg";
import NoImage from "../../../../admin/assets/icons/noimage.svg";
import { fetchSingleRecord, getTranslatedValue } from "@helper";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";
import { useSelector } from "react-redux";
import { Loader } from "@UI";

import styled from "@emotion/styled";

const MyAdsModal = ({ data, loading, hide }) => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();
  const [favData, setFavResult] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    setFavResult(data);
  }, [data]);

  const GetAdImg = (adsData) => {
    let adPicture = "";
    adsData?.data?.length > 0 &&
      adsData?.data?.forEach((child) => {
        if (child?.name === "Add Pictures") {
          adPicture = Array.isArray(child?.value)
            ? child?.value[0]
            : child?.value?.split(",")[0];
        }
      });

    if (adPicture) {
      return adPicture;
    } else {
      return NoImage;
    }
  };

  const GetTitle = (adsData) => {
    let title = "";
    adsData?.data?.length > 0 &&
      adsData?.data?.forEach((child) => {
        if (child?.name === "Title") {
          title += getTranslatedValue(lang, child, "value");
        }
      });
    adsData?.data?.length > 0 &&
      adsData?.data?.forEach((child) => {
        if (child?.name === "Make") {
          title += " | " + getTranslatedValue(lang, child, "value");
        }
      });
    adsData?.data?.length > 0 &&
      adsData?.data?.forEach((child) => {
        if (child?.name === "Body Type") {
          title += " | " + getTranslatedValue(lang, child, "value");
        }
      });

    if (title) {
      return title?.length > 38 ? title?.substring(0, 38) + "..." : title;
    } else {
      return t("no_title");
    }
  };

  const GetPrice = (adsData) => {
    let price = "";
    adsData?.data?.length > 0 &&
      adsData?.data?.forEach((child) => {
        if (child?.name === "Price") {
          price += t("aed") + " " + getTranslatedValue(lang, child, "value");
        }
      });
    if (price) {
      return price;
    } else {
      return t("aed") + " 0";
    }
  };
  const GetLocation = (adsData) => {
    let location = "";
    adsData?.data?.length > 0 &&
      adsData?.data?.forEach((child) => {
        if (child?.name === "Add Location") {
          location += " | in " + child?.value?.split("_")[0];
        }
      });
    if (location) {
      return location?.length > 30
        ? location?.substring(0, 31) + "..."
        : location;
    }
  };
  const handleNavigation = (items) => {
    const id = items?.["_id"];
    const link = fetchSingleRecord(items?.data, "ad_link");
    const urlLink =
      lang === "en" ? `${link?.value}/${id}` : `${link?.value_ar}/${id}`;
    navigate(`/ad/${urlLink}`);
    hide();
  };

  return (
    <div className="bg-[#ffffff] text-black min-w-[300px] max-w-[420px]">
      <div className="px-[12px] py-[22px] ">
        <div className={`${lang === "ar" ? "justify-end" : ""} flex  `}>
          <span className="heading">
            {t("my_ads")} ({data?.length || 0})
          </span>
        </div>

        <div dir={lang === "ar" ? "rtl" : "ltr"}>
          {!loading ? (
            data?.length > 0 ? (
              data?.map((items, index) => (
                <div
                  className="favItem cursor-pointer"
                  key={index}
                  onClick={() => handleNavigation(items)}
                >
                  <div className="favItemLeft">
                    <img src={GetAdImg(items)} alt="carss" />
                  </div>
                  <div className="favItemRight">
                    <div
                      className={` ${lang === "ar" ? "items-end" : ""
                        } flex items-start favItemRight_Top`}
                    >
                      <span>{GetTitle(items)}</span>
                    </div>
                    <div
                      className={`${lang === "ar" ? "items-end" : ""
                        } favItemRight_Below flex items-start`}
                    >
                      <span className="">
                        {GetPrice(items)}
                        <span
                          className={`${lang === "ar" ? "mr-2" : ""}`}
                          dir={lang === "ar" ? "ltr" : ""}
                        >
                          {GetLocation(items).substring(0, 15) + ".."}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center mt-5 flex justify-center items-center w-full h-[200px] flex-col gap-4">
                <img src={myadsImg} alt="no data" className="w-full h-full" />
                <span className="font-Montserrat font-[500] text-sm">
                  {t("you_haven’t_placed_any_ads_yet")}
                </span>
              </div>
            )
          ) : (
            <div className="h-[200px] flex justify-center items-center">
              <Loader width="20" height="20" />
            </div>
          )}
        </div>
      </div>
      <div className="ModalBottomTextHead">
        <span
          className="ModalBottomText"
          onClick={() => {
            navigate("/my-ads");
            hide();
          }}
        >
          {t("view_all_ads")}
        </span>
      </div>
    </div>
  );
};

export default MyAdsModal;
