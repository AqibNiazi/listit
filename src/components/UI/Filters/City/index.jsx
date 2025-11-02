import React, { useState, useRef, useEffect } from "react";
import Drawer from "@mui/material/Drawer";
import {
  bodyDataForSummaryState,
  setBodyDataForSummaryReducer,
} from "../../../../store/adsDataSlice";
import { useDispatch, useSelector } from "react-redux";
import { Popover } from "antd";
import { languageState } from "@store/translationSlice";

import "./cityModal.css";
import {
  attributeIdState,
  dependentDataState,
  reloadIDState,
} from "../../../../store/FilterControlRefresh";
import cityData from "../../../../layout/CityFilter/cityData";
import { CityFilterDataState } from "../../../../store/cityFilterSlice";

const CityFilter = ({
  label,
  placeholder,
  options,
  loader,
  labelAr,
  mainItem,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isButtonClicked, setIsButtonClicked] = useState(false); // State for button click
  const [selectedOption, setSelectedOption] = useState(null);
  const language = useSelector(languageState);
  const reloadID = useSelector(reloadIDState);
  const attributeId = useSelector(attributeIdState);
  const dependentData = useSelector(dependentDataState);
  const dropdownRef = useRef(null);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const CityFilterData = useSelector(CityFilterDataState);
  const hide = () => {
    setOpen(false);
  };
  const handleOpenChange = (newOpen) => {
    setOpen(newOpen);
  };
  const bodyDataForsummary = useSelector(bodyDataForSummaryState);

  // const options = [
  //   "All Cities",
  //   "Dubai",
  //   "Abu Dhabi",
  //   "Ras Al Khaimah",
  //   "Sharjah",
  //   "Fujairah",
  //   "Ajman",
  //   "Umm Al Quwain",
  // ];

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const selectOption = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
    dispatch(setBodyDataForSummaryReducer({ key: label, value: option }));
    toggleDrawer();
  };

  const handleFocusChange = (event) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.relatedTarget)
    ) {
      setIsOpen(false);
    }
  };

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 767);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 767);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const GetData = (option, index) => {
    if (dependentData?.includes(mainItem?.CategoryFieldId)) {
      if (
        mainItem?.CategoryFieldID === reloadID &&
        option?.reloadByFieldIds === attributeId
      ) {
        return (
          <button
            key={index}
            onClick={() => selectOption(option?.attributeName)}
            className={
              bodyDataForsummary?.data?.Emirates === option?.attributeName
                ? "px-4 py-1 text-sm bg-primary text-white rounded-lg border border-gray-300 font-Montserrat"
                : "px-4 py-1 text-sm  text-black hover:bg-primary hover:text-white rounded-lg border border-gray-300 font-Montserrat"
            }
            role="menuitem"
          >
            {language === "en"
              ? option?.attributeName
              : option?.attributeNameAr}
          </button>
        );
      }
    } else {
      return (
        <button
          key={index}
          onClick={() => selectOption(option?.attributeName)}
          className={
            bodyDataForsummary?.data?.Emirates === option?.attributeName
              ? "px-4 py-1 text-sm bg-primary text-white rounded-lg border border-gray-300 font-Montserrat"
              : "px-4 py-1 text-sm  text-black hover:bg-primary hover:text-white rounded-lg border border-gray-300 font-Montserrat"
          }
          role="menuitem"
        >
          {language === "en" ? option?.attributeName : option?.attributeNameAr}
        </button>
      );
    }
  };
  function GetContent() {
    return (
      <div className=" text-center rounded-md bg-white focus:outline-none font-Montserrat">
        <div
          className=" flex flex-wrap gap-2 p-2 overflow-auto h-[200px] w-[100%] md:w-[300px] cityModal font-Montserrat"
          role="menu"
          aria-labelledby="options-menu"
        >
          {!loader
            ? options?.map((option, index) => GetData(option, index))
            : "loading..."}
        </div>
      </div>
    );
  }
  const GetCityName = (cityName) => {
    let returndata;
    if (cityName) {
      cityData?.forEach((item) => {
        if (item?.cityEn === cityName) {
          returndata = item;
        }
      });
    }

    return returndata;
  };
  // useEffect(() => {
  //   if (CityFilterData?.cityEn === "All Cities") {
  //     dispatch(setBodyDataForSummaryReducer({ key: "Emirates", value: "" }));
  //   }
  // }, [CityFilterData]);
  return (
    <>
      {isMobile ? (
        <>
          <div className="relative w-full rounded-md border-2 ml-2 mt-1">
            <button
              type="button"
              onClick={() => {
                toggleDrawer();
              }}
              className={
                bodyDataForsummary?.data[label] === selectedOption
                  ? `flex w-full pl-2 pr-1 py-1 rounded-md items-center bg-primary`
                  : `flex w-full pl-2 pr-1 py-1 rounded-md items-center `
              }
              onBlur={handleFocusChange}
            >
              <div className="w-[max-content]">
                <div className="text-left whitespace-nowrap text-sm font-Montserrat">
                  {bodyDataForsummary?.data[label] ? (
                    <span className="font-Montserrat">
                      {bodyDataForsummary?.data[label]}
                    </span>
                  ) : (
                    <span className="font-Montserrat">{placeholder}</span>
                  )}
                </div>
              </div>
              <div className="w-2/6 ml-1 flex justify-center items-center">
                <div className="flex items-center">
                  <svg
                    className={`w-2.5 h-2.5 ${
                      isDrawerOpen ? "rotate-[-180]" : ""
                    }`}
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 10 6"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={isDrawerOpen ? "M1 5l4-4 4 4" : "M1 1l4 4 4-4"}
                    />
                  </svg>
                </div>
              </div>
            </button>
            <Drawer
              anchor="bottom"
              open={isDrawerOpen}
              onClose={() => setIsDrawerOpen(false)}
            >
              {" "}
              <div className="flex flex-col gap-1 pl-2 pr-2 pb-2 w-full ">
                {/* <div className="origin-top-left text-center mt-4 rounded-md shadow-lg shadow-gray-400 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10  "> */}
                <div className="flex justify-between items-center">
                  <h2 className="ml-3 pt-2 text-lg font-bold">Cities</h2>

                  <button
                    className="px-2 w-8 h-8 mt-1 text-white bg-slate-900 rounded-full hover:bg-primary"
                    onClick={() => setIsDrawerOpen(false)}
                  >
                    X
                  </button>
                </div>
                <hr className="border-gray-300 mx-1 mb-2" />
                <div
                  className="flex flex-wrap gap-2 p-2 mb-4"
                  role="menu"
                  aria-labelledby="options-menu"
                  ref={dropdownRef}
                >
                  {/* {options?.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        selectOption(option);
                        setIsButtonClicked(true); // Set button click state}
                      }}
                      className={`max-w-max px-4 py-2 hover:font-bold text-xs text-black rounded-lg border border-gray-300 ${
                        selectedOption === option
                          ? "bg-primary text-white"
                          : "hover:bg-primary hover:text-white"
                      }`}
                      role="menuitem"
                    >
                      {option}
                    </button>
                  ))} */}
                  {GetContent()}
                </div>
              </div>
              {/* </div> */}
            </Drawer>
          </div>
        </>
      ) : (
        <div
          className={
            bodyDataForsummary?.data[label] === selectedOption
              ? "relative w-full  border-r-2 bg-primary hover:rounded-xl"
              : "relative w-full  border-r-2 hover:bg-gray-100 hover:rounded-xl"
          }
        >
          <Popover
            content={GetContent()}
            trigger="click"
            open={open}
            placement="bottomRight"
            onOpenChange={handleOpenChange}
            arrow={false}
          >
            <button
              type="button"
              onClick={toggleDropdown}
              className="flex w-full px-4 py-2 items-center font-Montserrat"
              onBlur={handleFocusChange} // Integrating the handleFocusChange function here
            >
              <div className="w-5/6 ">
                <div className="text-left font-semibold text-sm whitespace-nowrap font-Montserrat">
                  <label>{language === "en" ? label : labelAr}</label>
                </div>
                <div className="text-left text-xs whitespace-nowrap font-Montserrat">
                  {bodyDataForsummary?.data[label] ? (
                    <span className="font-Montserrat">
                      {language === "en"
                        ? GetCityName(bodyDataForsummary?.data[label])?.cityEn
                        : GetCityName(bodyDataForsummary?.data[label])?.cityAr}
                    </span>
                  ) : (
                    <span className="font-Montserrat">{placeholder}</span>
                  )}
                </div>
              </div>
              <div className="w-2/6 pl-2 flex justify-center items-center font-Montserrat">
                <div className="flex items-center">
                  <svg
                    className={`w-3 h-3 ${open ? "rotate-[-180]" : ""}`}
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 10 6"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={open ? "M1 5l4-4 4 4" : "M1 1l4 4 4-4"}
                    />
                  </svg>
                </div>
              </div>
            </button>
          </Popover>
        </div>
      )}
    </>
  );
};

export default CityFilter;
