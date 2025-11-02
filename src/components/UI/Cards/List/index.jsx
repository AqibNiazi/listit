import React, { useState } from "react";
import toast from "react-hot-toast";
import {
  faSolidHeart,
  faRegularHeart,
  FontAwesomeIcon,
  faPhone,
  emptyList,
} from "@Asset";
import { useNavigate } from "react-router-dom";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import { fetchFavouriteAds } from "@store/favouriteAdsSlice";
import { fetchUserData } from "@store/loginSlice";
import { useDispatch, useSelector } from "react-redux";
import {
  Delete,
  ShareModel,
  Share,
  Calendar,
  SteeringWheel,
  Location,
  Globe,
  TransmissionType,
  ShowPhoneNumber,
} from "@UI";
import { websiteURL } from "@api/config";
import { setShareLink } from "@store/authSlice";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { openLoginModel } from "@store/modelSlice"; // Replace with correct import path
import { numberWithCommas, getTranslatedValue } from "@helper";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";
const ListCard = ({
  id,
  createdBy,
  title,
  pictures,
  year,
  location,
  kilometers,
  regionalSpec,
  price,
  time,
  link,
  isFav,
  steeringSide,
}) => {
  const lang = useSelector(languageState);
  const LocationData =
    lang === "en"
      ? location?.value?.split("-")[0]
      : location?.value_ar?.split("-")[0];
  const firstLocation = LocationData.trim();
  const { t } = useTranslate();
  const userData = {
    ID: createdBy?.["_id"],
    Email: createdBy?.["email"],
    Name: createdBy?.["name"],
    PhoneNumber: createdBy?.["phoneNumber"],
    ProfilePicture: createdBy?.["profilePicture"],
  };
  const [isPhoneModelOpen, setIsPhoneModelOpen] = useState(false);
  const [isFavourite, setIsFavourite] = useState(false);
  const isLoggedIn = useSelector((state) => state.login.isLoggedIn);
  const [isShareModelOpen, setIsShareModelOpen] = useState(false);
  const Title = getTranslatedValue(lang, title, "value");
  const Price = getTranslatedValue(lang, price, "value");
  const Year = getTranslatedValue(lang, year, "value");
  const Link =
    lang === "en" ? `${link?.value}/${id}` : `${link?.value_ar}/${id}`;
  const Kilometers = numberWithCommas(
    getTranslatedValue(lang, kilometers, "value")
  );
  const adsPath = `${websiteURL}/ad/${Link}`;
  const SteeringSide =
    lang === "en" ? steeringSide?.value : steeringSide?.value_ar;
  const RegionalSpec =
    lang === "en" ? regionalSpec?.value : regionalSpec?.value_ar;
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

  const showPhoneNumberModel = (event) => {
    event.stopPropagation();
    if (isLoggedIn === true) {
      setIsPhoneModelOpen(true);
    } else {
      dispatch(openLoginModel());
    }
  };
  const hidePhoneNumberModel = (event) => {
    event.stopPropagation();
    setIsPhoneModelOpen(false);
  };
  const openShareModelFunc = (event) => {
    event.stopPropagation();
    dispatch(setShareLink(adsPath));
    setIsShareModelOpen(true);
  };
  const closeShareModelFunc = (event) => {
    event.stopPropagation();
    setIsShareModelOpen(false);
  };
  const handleFavourite = async (event) => {
    event.stopPropagation();
    if (isLoggedIn) {
      setIsFavourite((prevIsFavourite) => !prevIsFavourite); // Update state based on previous value
      const token = localStorage.getItem("token");
      try {
        const response = await clientBaseURL.post(
          clientEndPoints.favouriteAds,
          {
            Id: id,
            IsFav: !isFavourite, // Use the updated state value
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (response.status >= 200 && response.status < 300) {
          fetchFavouriteAds();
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
    } else {
      dispatch(openLoginModel());
    }
  };

  return (
    <div
      className="flex flex-col md:flex-row mx-2 md:mx-0 p-2 rounded-lg hover:shadow-[rgba(17,_17,_26,_0.1)_0px_0px_16px] shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px] h-full lg:h-52  mb-6 cursor-pointer"
      key={id}
      onClick={() => navigate(`/ad/${Link}`)}
    >
      <div className="flex items-center md:items-start relative w-full  md:max-w-xs">
        <div className="w-full md:h-full pb-3 md:pb-0">
          <LazyLoadImage
            src={FirstPicture ? FirstPicture : emptyList}
            className="rounded-lg mb-1 w-full h-full max-h-52 object-cover shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px]"
            alt="ads pictures"
          />
          <div className="absolute top-0 right-0 flex justify-end pt-2 pr-2">
            <button
              type="button"
              className={`flex items-center justify-center hover:bg-gray-500 bg-gray-400 rounded-md text-white px-2 py-1 
                
              `}
              onClick={openShareModelFunc}
            >
              <Share
                className="w-4 h-4 text-inherit cursor-pointer"
                stroke="text-inherit"
              />
            </button>
            <button
              className={`flex items-center justify-center hover:bg-gray-500 bg-gray-400  rounded-md text-white px-2 py-1 ${
                lang === "en" ? "ml-1" : "mr-1"
              }`}
              type="button"
              onClick={handleFavourite}
            >
              <FontAwesomeIcon
                icon={isFavourite ? faSolidHeart : faRegularHeart}
                className="text-inherit w-4 h-4"
              />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col  px-0 md:px-3 w-full">
        <div className="flex justify-between py-3 text-secondary">
          <span className="text-xl font-semibold">
            {Price && `AED ${numberWithCommas(Price)}`}
          </span>

          {isFav && (
            <span onClick={(e) => DeleteFav(e)}>
              <Delete className="w-5 h-5 cursor-pointer" />
            </span>
          )}
        </div>

        <div className="text-base capitalize font-normal lg:font-semibold text-secondary font-Montserrat pb-4">
          {Title.length > 40 ? `${Title.substring(0, 40)}...` : Title}
        </div>

        <div className="flex flex-wrap pb-4">
          {Year && (
            <span
              className={`flex items-center text-sm lg:text-base font-Montserrat font-normal`}
            >
              <Calendar
                className={`${lang === "en" ? "pr-1" : "pl-1"} w-6 h-6`}
              />
              {Year}
            </span>
          )}
          {Kilometers && (
            <div
              className={`flex items-center font-Montserrat text-sm lg:text-base box-border ${
                Year === null ? "ml-0 mr-0" : lang === "en" ? "ml-2" : "mr-2"
              }`}
            >
              <TransmissionType
                className={`${lang === "en" ? "pr-1" : "pl-1"}
               w-6 h-6`}
              />
              {/* {`${Kilometers}  ${t("km")}`} */}
              {`${Kilometers}  ${t("mi")}`}
            </div>
          )}
          {SteeringSide && (
            <div
              className={`flex items-center font-Montserrat ${
                lang === "en" ? "ml-2" : "mr-2"
              } text-sm lg:text-base`}
            >
              <SteeringWheel
                className={`${lang === "en" ? "pr-1" : "pl-1"} w-6 h-6`}
              />
              {`${SteeringSide}`}
            </div>
          )}

          {RegionalSpec && (
            <div
              className={`flex items-center font-Montserrat ${
                lang === "en" ? "ml-2" : "mr-2"
              } text-sm lg:text-base`}
            >
              <Globe className={`${lang === "en" ? "pr-1" : "pl-1"} w-6 h-6`} />
              {RegionalSpec?.length > 20
                ? RegionalSpec?.substring(0, 20)
                : RegionalSpec}
            </div>
          )}
        </div>
        <hr className="text-tertiary pb-4" />
        <div className="flex justify-between pb-4">
          {location && (
            <div className={`flex font-Montserrat  lang === "en" && "mr-2"`}>
              <Location
                strokeColor="#A2B615"
                strokeWidth="2"
                className={`${lang === "en" ? "pr-1" : "pl-1"} w-6 h-6`}
              />
              <span className="flex items-center text-sm lg:text-base capitalize font-Montserrat text-secondary">
                {/* {location?.value?.split("_")[0]?.length > 30
                  ? location?.value?.split("_")[0]?.substring(0, 30) + "..."
                  : location?.value?.split("_")[0]} */}
                {firstLocation}
              </span>
            </div>
          )}
          <span className="flex items-center text-sm font-Montserrat text-secondary">
            {time && `${t("posted")} ${time}`}
          </span>
        </div>
      </div>
      <button
        className="flex items-center justify-center md:hidden py-2 w-full border-2 rounded-md border-primary text-primary mb-3"
        type="button"
        onClick={showPhoneNumberModel}
      >
        <FontAwesomeIcon icon={faPhone} className="text-primary w-4 h-4" />
        <span className="text-tertiary font-semibold text-md pl-1">
          {t("call")}
        </span>
      </button>
      {isShareModelOpen && <ShareModel closeModel={closeShareModelFunc} />}
      {isPhoneModelOpen && (
        <ShowPhoneNumber
          closeModel={hidePhoneNumberModel}
          userData={userData}
        />
      )}
    </div>
  );
};

export default ListCard;
