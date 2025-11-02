import React, { useEffect, useState } from "react";
import FilterButton from "./FilterButton";
import { H1 } from "@UI";
import { FontAwesomeIcon, faCar, faMotorcycle, faTruck } from "@Asset";

import { useDispatch, useSelector } from "react-redux";
import { filterValuesState, setTitleReducer } from "@store/filtersValuesSlice";
import { homeStatusState } from "@store/homeSearchStatusSlice";
import {
  setBodyDataForSummaryReducer,
  unSetBodyDataForSummaryReducer,
} from "@store/adsDataSlice";
import { useNavigate } from "react-router-dom";
import { SearchOutlined } from "@ant-design/icons";
import { fetchSystemSettings } from "@store/systemSettingsSlice";
import useTranslate from "@hooks/useTranslate"; //(import hook)
import { languageState } from "@store/translationSlice";




const Carousel = ({ items }) => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [currentIcon, setCurrentIcon] = useState(faCar); // Initial icon is set to faCar
  const icons = [faCar, faMotorcycle, faTruck]; // Array of FontAwesome icons
  const [index, setIndex] = useState(0); // Index to track current icon
  const filterValues = useSelector(filterValuesState);
  const homeStatus = useSelector(homeStatusState);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 990);
  const homepageBanner = useSelector(
    (state) => state?.systemSettings?.systemSettingsData
  );
  const HomepageBannerData = homepageBanner?.["Homepage Banner"];

  function getDesktopBanner(data) {
    const desktopBanner = data?.find(
      (item) => item?.name?.toLowerCase() === "desktop"
    );
    return desktopBanner ? desktopBanner.value : null;
  }

  // Function to get value of mobile banner
  function getMobileBanner(data) {
    const mobileBanner = data?.find(
      (item) => item?.name?.toLowerCase() === "mobile"
    );
    return mobileBanner ? mobileBanner.value : null;
  }

  // Usage
  const desktopBannerValue = getDesktopBanner(HomepageBannerData);
  const mobileBannerValue = getMobileBanner(HomepageBannerData);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 990);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  useEffect(() => {
    dispatch(fetchSystemSettings("Homepage Banner"));
  }, []);
  const HandleHomeSearch = () => {
    if (!filterValues?.Title) return;
    dispatch(unSetBodyDataForSummaryReducer());
    dispatch(
      setBodyDataForSummaryReducer({
        key: "Title",
        value: `%${filterValues?.Title}`,
      })
    );
    dispatch(
      setBodyDataForSummaryReducer({
        key: "Category",
        value: homeStatus,
      })
    );

    navigate(`/car-listing/${homeStatus}`);
  };
  // mobile searchbar function is start here
  const HandleMobileSearch = () => {
    if (!filterValues?.Title) return;
    dispatch(unSetBodyDataForSummaryReducer());
    dispatch(
      setBodyDataForSummaryReducer({
        key: "Title",
        value: `%${filterValues?.Title}`,
      })
    );
    dispatch(
      setBodyDataForSummaryReducer({
        key: "Category",
        value: homeStatus,
      })
    );

    navigate(`/car-listing/All`);
  };
  // mobile searchbar function is end here
  const desktopBackground = {
    backgroundImage: `url(${
      isMobile ? mobileBannerValue : desktopBannerValue
    })`,
  };

  // Function to change icon every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % icons.length); // Cycle through icons
    }, 4000);

    return () => clearInterval(interval); // Cleanup function to clear interval on component unmount
  }, [icons.length]);

  // Update current icon when index changes
  useEffect(() => {
    setCurrentIcon(icons[index]);
  }, [index, icons]);

  return (
    <div className="lg:mx-4 xl:mx-2">
      <div
        className={`w-full ${
          isMobile ? "h-[5rem] mb-4" : "h-[28rem] my-4"
        } px-4 box-border  text-white flex flex-col justify-center rounded-md items-center bg-center bg-cover`}
        style={isMobile ? {} : desktopBackground}
      >
        {!isMobile && (
          <H1 className="font-bold text-center text-[28px] text-white mb-6 font-Montserrat">
            {t("the_UAE's_leading_marketplace_to_buy_and_sell_cars")}
          </H1>
        )}
        <div
          className={`${
            isMobile ? "w-full" : "lg:w-9/12 xl:w-7/12 bg-black"
          } mx-auto p-4 rounded-lg  bg-opacity-50`}
        >
          {isMobile ? (
            <div className="relative flex items-center w-full h-full px-2 py-2 rounded-3xl focus-within:shadow-lg bg-white overflow-hidden mb-4 border border-gray-500">
              <div className="grid place-items-center h-full w-12 text-black animate-pulse">
                {index === 0 && (
                  <FontAwesomeIcon
                    icon={faCar}
                    className="h-6 w-6 text-primary"
                  />
                )}
                {index === 1 && (
                  <FontAwesomeIcon
                    icon={faMotorcycle}
                    className="h-6 w-6 text-primary"
                  />
                )}
                {index === 2 && (
                  <FontAwesomeIcon
                    icon={faTruck}
                    className="h-6 w-6 text-primary"
                  />
                )}
              </div>
              <input
                className="peer h-full text-sm w-full pr-2 placeholder:text-lg outline-none text-black"
                type="text"
                id="search"
                placeholder={t("enter_keywords")}
                onChange={(e) => dispatch(setTitleReducer(e.target.value))}
              />
              <div onClick={HandleMobileSearch}>
                <SearchOutlined className="text-black text-lg cursor-pointer mr-2" />
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row justify-between pb-1 items-center">
              <span className="font-normal text-2xl font-Montserrat">
                {t(" searching_in")}
              </span>
              <div className="flex flex-wrap gap-4">
                <FilterButton text={t("all")} />
                {items?.length > 0 &&
                  items?.map((item, index) => (
                    <FilterButton
                      key={index}
                      text={item?.label}
                      count={item?.value}
                    />
                  ))}
              </div>
            </div>
          )}

          {!isMobile && (
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <div className="relative flex items-center w-full h-full px-2 py-2 rounded focus-within:shadow-lg bg-white overflow-hidden mb-4 sm:mb-0">
                <div className="grid place-items-center h-full w-12 text-black">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <input
                  className="peer h-full w-full outline-none text-sm pr-2 placeholder:text-lg text-black"
                  type="text"
                  id="search"
                  placeholder={t("enter_keywords")}
                  onChange={(e) => dispatch(setTitleReducer(e.target.value))}
                />
              </div>
              <button
                className={`${
                  lang === "ar" && "mr-1"
                } bg-primary text-white px-6 py-[6px] rounded outline-none font-semibold font-Montserrat text-lg ml-3`}
                onClick={HandleHomeSearch}
              >
                {t("search")}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Carousel;
