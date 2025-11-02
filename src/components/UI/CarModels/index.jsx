import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  filterValuesState,
  setSingleFilters,
} from "../../../store/filtersValuesSlice";
import { useDispatch, useSelector } from "react-redux";
import { setBodyDataForSummaryReducer } from "../../../store/adsDataSlice";
import { languageState } from "../../../store/translationSlice";
import useTranslate from "@hooks/useTranslate";

const CarModels = ({ carModels }) => {
  const { t } = useTranslate();
  const [showAll, setShowAll] = useState(false);
  const maxDisplayedButtons = 6;
  const dispatch = useDispatch();
  const filterValues = useSelector(filterValuesState);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 767);
  const lang = useSelector(languageState);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 767);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleViewClick = () => {
    setShowAll(!showAll);
  };

  const displayedModels = showAll
    ? carModels
    : carModels.slice(0, maxDisplayedButtons);

  const settings = {
    infinite: false,
    slidesToShow: 2,
    slidesToScroll: 1,
    swipeToSlide: true,
    variableWidth: true,
  };
  useEffect(() => {
    console.log("dispalayed model", displayedModels);
  }, [displayedModels]);

  function HandleCarListBtn(carText) {
    dispatch(setBodyDataForSummaryReducer({ key: "Make", value: carText }));
    dispatch(setSingleFilters({ key: "Make", value: carText }));
  }

  return (
    <>
      {isMobile ? (
        <div
          className={`
           flex justify-between items-center`}
        >
          <div>
            <Slider {...settings}>
              {displayedModels.map((car, index) => (
                <div className="flex">
                  <button
                    key={index}
                    className={
                      filterValues?.Make === car[0]
                        ? "bg-primary border-2 text-white hover:border-base border-primary rounded-xl px-3 py-2 mx-1 my-1"
                        : "border-2 hover:text-primary hover:border-base border-secondary hover:border-primary rounded-xl px-3 py-2 mx-1 my-1"
                    }
                    onClick={() => HandleCarListBtn(car[0])}
                  >
                    <span>{car[0]}</span>
                    <span className="mx-1">({car[1]})</span>
                  </button>
                </div>
              ))}
              {carModels?.length > maxDisplayedButtons && (
                <div>
                  <button
                    onClick={handleViewClick}
                    className="rounded-xl border-base text-primary border-2 font-bold	 border-primary px-3 py-2 mx-1 my-1"
                  >
                    {showAll ? t("view_less") : t("view_more")}
                  </button>
                </div>
              )}
            </Slider>
          </div>
        </div>
      ) : (
        <div className="flex justify-between items-center">
          <div className="w-10/12 flex flex-wrap">
            {displayedModels.map((car, index) => (
              <button
                key={index}
                className={
                  filterValues?.Make === car[0]
                    ? "bg-primary border-[1px] text-xs text-white hover:border-base border-primary rounded-xl px-2 py-2 mx-2 my-1"
                    : "border-[1px] text-xs hover:text-primary hover:border-base border-secondary hover:border-primary rounded-xl px-2 py-2 mx-2 my-1"
                }
                onClick={() => HandleCarListBtn(car[0]?.split("|")[0])}
              >
                <span>
                  {lang === "en"
                    ? car[0]?.split("|")[0]
                    : car[0]?.split("|")[1]}
                </span>
                <span className="mx-1">({car[1]})</span>
              </button>
            ))}
          </div>
          {carModels?.length > maxDisplayedButtons && (
            <div>
              <button
                onClick={handleViewClick}
                className="rounded-xl text-xs border-base text-primary border-[1px] border-primary px-3 py-1"
              >
                {showAll ? t("view_less") : t("view_more")}
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default CarModels;
