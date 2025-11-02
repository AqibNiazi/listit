import React from "react";
import { useNavigate } from "react-router-dom";
import { H1, Loader } from "@UI";
import "./favModal.css";
import { emptyfavourite } from "@Asset";
import { fetchSingleRecord, numberWithCommas } from "@helper";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";
import { useSelector } from "react-redux";

const FavouritesModal = ({ data, loading, hide }) => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();
  const navigate = useNavigate();
  const getImage = (item) => {
    const pictures = fetchSingleRecord(item?.data, "add pictures");
    const firstPicture = pictures?.value?.split(",")[0];
    return firstPicture;
  };
  const getTitle = (item) => {
    const title = fetchSingleRecord(item?.data, "title");
    const titleValue = lang === "en" ? title?.value : title?.value_ar;
    return titleValue;
  };
  const getPrice = (item) => {
    const price = fetchSingleRecord(item?.data, "price");
    const priceValue = lang === "en" ? price?.value : price?.value_ar;
    return priceValue;
  };
  const getLocation = (item) => {
    const location = fetchSingleRecord(item?.data, "add location");
    const locationValue = location?.value?.split("_")[0];
    return locationValue;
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
    <div className="bg-white   min-w-80 max-w-96">
      <div className={`${lang === "ar" ? "justify-end" : ""} flex  `}>
        <H1 className="font-Montserrat font-semibold text-secondary text-base pb-4">
          {t("my_favorites")} ({data?.length || 0})
        </H1>
      </div>
      {!loading ? (
        data?.length > 0 ? (
          data?.map((items, index) => (
            <div
              className="flex mb-4"
              key={index}
              dir={lang === "ar" ? "rtl" : "ltr"}
            >
              <div
                className="max-w-12 max-h-12 cursor-pointer"
                onClick={() => handleNavigation(items)}
              >
                <img
                  src={getImage(items)}
                  alt="ads"
                  className="w-full h-full object-cover rounded box-content"
                />
              </div>
              <div
                className={`${lang === "en" ? "ml-2" : "mr-2"} cursor-pointer`}
                onClick={() => handleNavigation(items)}
              >
                <p className="font-semibold capitalize pb-2">
                  {getTitle(items) && getTitle(items)?.length > 28
                    ? `${getTitle(items)?.substring(0, 32)}...`
                    : getTitle(items)}
                </p>

                <p
                  className={`${lang === "ar" ? "text-left" : ""
                    } text-right font-Montserrat flex items-center `}
                >
                  <span
                    className={`text-sm text-secondary font-medium ${lang === "en" ? "mr-2" : "ml-2"
                      }`}
                  >
                    {`${t("aed")} ${numberWithCommas(getPrice(items))}`}
                  </span>
                  {getLocation(items) && (
                    <div className="w-1 h-1 bg-black rounded"></div>
                  )}
                  <span
                    className={`text-sm text-secondary font-medium ${lang === "en" ? "ml-2" : "mr-2"
                      }`}
                  >
                    {getLocation(items) && getLocation(items)?.length > 15
                      ? `${getLocation(items)?.substring(0, 20)}...`
                      : getLocation(items)}
                  </span>
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="w-full flex flex-col items-center justify-center">
            <div className="flex justify-center w-full h-full pb-3">
              <img src={emptyfavourite} alt="no data" className="w-72 h-full" />
            </div>
            <p className="font-Montserrat font-medium text-sm pb-3">
              {t("you_have_no_favorite_ads_yet")}
            </p>
          </div>
        )
      ) : (
        <div className="h-52 flex justify-center items-center">
          <Loader width="20" height="20" />

        </div>
      )}

      <div className="text-center border-t border-gray-400 pt-3">
        <span
          className="text-primary font-semibold text-base font-Montserrat capitalize cursor-pointer"
          onClick={() => {
            navigate("/my-favourites");
            hide();
          }}
        >
          {t("view_all_favorites")}
        </span>
      </div>
    </div>
  );
};

export default FavouritesModal;
