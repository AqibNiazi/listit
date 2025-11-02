import React from "react";
import { useNavigate } from "react-router-dom";
import { Delete, Calendar, Location, TransmissionType } from "@UI";
import toast from "react-hot-toast";
import { emptyGrid } from "@Asset";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import { fetchFavouriteAds } from "@store/favouriteAdsSlice";
import { useDispatch } from "react-redux";
import { fetchUserData } from "@store/loginSlice";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { numberWithCommas, getTranslatedValue } from "@helper";
import { useSelector } from "react-redux";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";

const GridCard = ({
  id,
  title,
  pictures,
  year,
  location,
  kilometers,
  price,
  time,
  isFav,
  link,
  className,
  dir,
}) => {

  const lang = useSelector(languageState);
  const LocationData =
    lang === "en"
      ? location?.value?.split("-")[0]
      : location?.value_ar?.split("-")[0];
  const firstLocation = LocationData.trim();
  const { t } = useTranslate();

  const Title = getTranslatedValue(lang, title, "value");
  const Price = getTranslatedValue(lang, price, "value");
  const Year = getTranslatedValue(lang, year, "value");

  const Link =
    lang === "en" ? `${link?.value}/${id}` : `${link?.value_ar}/${id}`;
  const Kilometers = numberWithCommas(
    getTranslatedValue(lang, kilometers, "value")
  );

  const Pictures =
    (Array.isArray(pictures?.value)
      ? pictures?.value[0]
      : pictures?.value?.split(",")) || "";
  const FirstPicture = Array?.isArray(Pictures)
    ? Pictures?.[0]
    : Pictures || "";
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const DeleteFav = async (event) => {
    event.stopPropagation();
    const token = localStorage.getItem("token");
    try {
      const response = await clientBaseURL.post(
        clientEndPoints.favouriteAds,
        {
          Id: id,
          IsFav: false, // Use the updated state value
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.status >= 200 && response.status < 300) {
        dispatch(fetchFavouriteAds());
        dispatch(fetchUserData());
        toast.success(response?.data?.message);
      }
    } catch (error) {
      if (error?.response) {
        toast.error(
          error?.response?.data?.error ||
            error?.response?.data?.message ||
            "Something went wrong!"
        );
      }
    }
  };

  return (
    <div
      className={`max-w-[19rem]  w-80 lg:w-full  h-full rounded-lg hover:shadow-[rgba(17,_17,_26,_0.1)_0px_0px_16px] shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px] cursor-pointer ${className}`}
      key={id}
      onClick={() => navigate(`/ad/${Link}`)}
    >
      <div className="flex justify-center w-full h-48  p-1">
        <LazyLoadImage
          src={FirstPicture ? FirstPicture : emptyGrid}
          className="rounded-lg w-full h-full object-cover"
          alt="ads pictures"
        />
      </div>
      <div className="px-2 py-1" dir={dir}>
        <div className="flex items-center font-Montserrat font-semibold text-lg text-primary mb-2">
          {Price && `${t("aed")} ${numberWithCommas(Price)}`}
        </div>
        <div className="font-semibold capitalize font-Montserrat text-secondary text-base mb-2">
          {Title.length > 23 ? `${Title.substring(0, 23)}...` : Title}
        </div>

        <div className="flex font-Montserrat  font-normal text-sm text-tertiary mb-2">
          {Year && (
            <span className="flex items-center">
              <Calendar
                className={`${lang === "en" ? "pr-1" : "pl-1"} w-6 h-6`}
              />{" "}
              {t("year")} : {Year}
            </span>
          )}

          {Kilometers && (
            <span
              className={`flex ${
                Year === null ? "ml-0" : lang === "en" ? "ml-2" : "mr-2"
              } items-center`}
            >
              <TransmissionType
                className={`${lang === "en" ? "pr-1" : "pl-1"} w-6 h-6`}
              />
              {/* {t("km")} : {Kilometers} */}
              {t("mi")} : {Kilometers}
            </span>
          )}
        </div>
        <div className="flex justify-between items-center capitalize font-Montserrat font-normal text-sm text-tertiary mb-2">
          {location && (
            <div className="flex items-center">
              <Location
                strokeColor="#A2B615"
                strokeWidth="2"
                className={`${lang === "en" ? "pr-1" : "pl-1"} w-6 h-6`}
              />
              {/* {location?.value?.split("_")[0]?.length > 14
                ? location?.value?.split("_")[0]?.substring(0, 14) + "..."
                : location?.value_ar?.split("_")[0]?.substring(0, 14) + "..."} */}
              {firstLocation && firstLocation.length > 15
                ? firstLocation.substring(0, 20) + "..."
                : firstLocation}
            </div>
          )}

          <div className="text-[13px] font-Montserrat text-tertiary font-normal">
            {isFav ? (
              <div onClick={(e) => DeleteFav(e)}>
                <Delete className="w-5 h-5 cursor-pointer" />
              </div>
            ) : (
              `${time}`
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GridCard;
