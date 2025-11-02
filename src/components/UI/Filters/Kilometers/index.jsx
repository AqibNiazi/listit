import React, { useState, useRef, useEffect } from "react";
import Drawer from "@mui/material/Drawer";
import {
  bodyDataForSummaryState,
  setBodyDataForSummaryReducer,
} from "../../../../store/adsDataSlice";
import { useDispatch, useSelector } from "react-redux";
import { Popover } from "antd";

import {
  filterValuesState,
  setPriceFilterValue,
} from "../../../../store/filtersValuesSlice";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";




const KilometerFilter = ({ label, placeholder }) => {
  const { t } = useTranslate();
  const lang = useSelector(languageState);


  const [isOpen, setIsOpen] = useState(false);
  const [fromKilometer, setFromKilometer] = useState(""); // Set initial 'from' kilometer
  const [toKilometer, setToKilometer] = useState(""); // Set initial 'to' kilometer
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isButtonClicked, setIsButtonClicked] = useState(false); // State for button click
  const dispatch = useDispatch();
  const filterValues = useSelector(filterValuesState);
  const bodyDataForsummary = useSelector(bodyDataForSummaryState);

  const [open, setOpen] = useState(false);
  const hide = () => {
    setOpen(false);
  };
  const handleOpenChange = (newOpen) => {
    setOpen(newOpen);
  };

  const dropdownRef = useRef(null);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
    setIsButtonClicked(false); // Reset filter button click state when closing the drawer
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const clearFilter = () => {
    setFromKilometer(""); // Reset 'from' kilometer to default
    setToKilometer(""); // Reset 'to' kilometer to default
    dispatch(setBodyDataForSummaryReducer({ key: "Kilometers", value: "" }));
  };

  const applyFilter = () => {
    // Handle applying filter logic here
    if (fromKilometer && toKilometer) {
      dispatch(
        setBodyDataForSummaryReducer({
          key: label,
          value: `${fromKilometer}->${toKilometer}`,
          // value: `${fromKilometer}`,
        })
      );
    } else {
      dispatch(
        setBodyDataForSummaryReducer({
          key: label,
          value: "",
          // value: `${fromKilometer}`,
        })
      );
    }

    setIsOpen(false); // Close the dropdown after applying the filter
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

  useEffect(() => {
    dispatch(
      setPriceFilterValue({
        mainKey: "Kilometers",
        mainKeyStart: { key: "startKilometer", value: fromKilometer },
        mainKeyEnd: { key: "endKilometer", value: toKilometer },
      })
    );
  }, [toKilometer, fromKilometer]);
  useEffect(() => {
    let { startKilometer, endKilometer } = filterValues?.Kilometers;
    if (!startKilometer && !endKilometer) {
      setFromKilometer("");
      setToKilometer("");
    }
  }, [filterValues]);

  function HandleSetFromKilo(e) {
    const newValue = e.target.value.replace(/\D/g, ""); // \D matches any non-digit character
    if (newValue?.length >= 0) setFromKilometer(newValue);
  }
  function HandleSettoKilo(e) {
    const newValue = e.target.value.replace(/\D/g, ""); // \D matches any non-digit character
    if (newValue?.length >= 0) setToKilometer(newValue);
  }
  function GetContent() {
    return (
      <div className="text-center  rounded-md bg-white focus:outline-none font-Montserrat">
        <div className="flex flex-col gap-4 p-4 w-full">
          <div className="flex justify-between items-center block lg:hidden">
            <h2 className=" ml-2 pt-2 text-lg font-bold font-Montserrat">
              {t("kilometers")}
            </h2>

            <button
              className={`${lang === "ar" ? "flex justify-center items-center" : ""} px-2 w-10 h-10 mt-1 text-white bg-slate-900 rounded-full hover:bg-primary font-Montserrat`}
              onClick={() => setIsDrawerOpen(false)}
              dir={lang === "ar" ? "rtl" : ""}

            >
              {t("x")}
            </button>
          </div>
          <div className=" flex justify-between items-center gap-2 font-Montserrat"
            dir={lang === "ar" ? "rtl" : ""}
          >
            <div className="flex flex-col">
              <label className={`${lang === "ar" ? "text-right" : ""} text-left font-Montserrat `}
                dir={lang === "ar" ? "rtl" : ""}

              >{t("from")}:</label>
              <input
                type="text"
                placeholder="0"
                value={
                  filterValues?.Kilometers?.startKilometer
                    ? filterValues?.Kilometers?.startKilometer?.replace(
                      /\B(?=(\d{3})+(?!\d))/g,
                      ","
                    )
                    : ""

                }
                onChange={(e) => HandleSetFromKilo(e)}
                className={`${lang === "ar" ? "text-right" : ""} border border-gray-300 rounded-md p-2 w-full mr-1 focus:outline-none font-Montserrat`}
              />
            </div>
            <div className="flex flex-col font-Montserrat">
              <label className={`${lang === "ar" ? "text-right" : ""} text-left font-Montserrat`}
                dir={lang === "ar" ? "rtl" : ""}

              >{t("to")}:</label>
              <input
                type="text"
                placeholder="100000"
                value={
                  filterValues?.Kilometers?.endKilometer
                    ? filterValues?.Kilometers?.endKilometer?.replace(
                      /\B(?=(\d{3})+(?!\d))/g,
                      ","
                    )
                    : ""
                }
                onChange={(e) => HandleSettoKilo(e)}
                className="border border-gray-300 rounded-md p-2 w-full  focus:outline-none font-Montserrat"
              />
            </div>
          </div>
          <div className="flex gap-4"
            dir={lang === "ar" ? "rtl" : ""}

          >
            <button
              onClick={clearFilter}
              className=" text-secondary py-2 px-6 rounded-md border border-secondary text-sm font-Montserrat"
            >
              {t("clear")}
            </button>
            <button
              onClick={applyFilter}
              className="bg-primary text-white py-2 px-4 rounded-md w-full font-Montserrat"
            >
              {t("apply_filter")}
            </button>
          </div>
        </div>
      </div>
    );
  }
  useEffect(() => {
    let pricedata = bodyDataForsummary?.data?.Kilometers?.split("->");
    if (!pricedata) return;
    if (!pricedata[0]) return;
    if (pricedata?.length === 0) return;
    setToKilometer(pricedata[1]);
    setFromKilometer(pricedata[0]);
  }, [bodyDataForsummary]);
  return (
    <>
      {isMobile ? (
        <div className="relative w-full rounded-md border-2 ml-6 mt-1 font-Montserrat">
          <button
            type="button"
            onClick={() => {
              toggleDrawer();
            }}
            onBlur={handleFocusChange} // Add the onBlur event here
            // className="flex w-full px-4 py-2"

            className={
              bodyDataForsummary?.data[label]
                ? `flex w-full pl-2 pr-1 py-1 rounded-md items-center bg-primary`
                : `flex w-full pl-2 pr-1 py-1 rounded-md items-center `
            }
          >
            <div className="w-5/6">
              <div className="text-left whitespace-nowrap text-sm font-Montserrat">
                <label>
                  {bodyDataForsummary?.data?.Kilometers
                    ? bodyDataForsummary?.data?.Kilometers?.length > 10
                      ? bodyDataForsummary?.data?.Kilometers?.substring(0, 10) +
                      "..."
                      : bodyDataForsummary?.data?.Kilometers
                    : label}
                </label>
              </div>
              {/* <div className="text-left">
                <span className="">{placeholder}</span>
              </div> */}
            </div>
            <div className="w-2/6  flex justify-center items-center font-Montserrat">
              <div className="flex items-center">
                <svg
                  className={`w-2.5 h-2.5 ${isDrawerOpen ? "rotate-[-180]" : ""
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
            {/* {isOpen && (
            <div className="origin-top-left absolute text-center left-0 mr-5 mt-2 rounded-md shadow-lg shadow-gray-400 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10  "> */}
            {/* <div
              className="flex flex-col gap-1 pl-2 pr-2 pb-2 w-full "
              ref={dropdownRef}
            >
              <div className="flex justify-between items-center">
                <h2 className="ml-2 pt-2 text-lg font-bold">Kilometers</h2>

                <button
                  className="px-2 w-8 h-8 mt-1 text-white bg-slate-900 rounded-full hover:bg-primary"
                  onClick={() => setIsDrawerOpen(false)}
                >
                  X
                </button>
              </div>

              <hr className="border-gray-300 mx-1 mb-2" />
              <div className="mb-4 flex justify-between">
                <div className="flex flex-col">
                  <label className="text-left">From:</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={fromKilometer}
                    onChange={(e) => setFromKilometer(e.target.value)}
                    className="border border-gray-300 rounded-md p-2 w-40 mr-1 focus:outline-none"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-left">To:</label>
                  <input
                    type="number"
                    placeholder="100000"
                    value={toKilometer}
                    onChange={(e) => setToKilometer(e.target.value)}
                    className="border border-gray-300 rounded-md p-2 w-40  focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex gap-4 py-4">
                <button
                  onClick={clearFilter}
                  className=" text-secondary py-2 px-6 rounded-md border border-secondary text-sm font-Montserrat "
                >
                  Clear
                </button>
                <button
                  onClick={() => {
                    applyFilter();
                    toggleDrawer();
                    setIsButtonClicked(true);
                  }}
                  className="bg-primary text-white py-2 px-4 rounded-md w-full"
                >
                  Apply Filter
                </button>
              </div>
            </div> */}
            {/* </div>
          )} */}
            {GetContent()}
          </Drawer>
        </div>
      ) : (
        <div
          className={
            bodyDataForsummary?.data[label]
              ? "relative w-full  border-r-2 bg-primary hover:rounded-xl"
              : "relative w-full  border-r-2 hover:bg-gray-100 hover:rounded-xl"
          }
        >
          <Popover
            content={GetContent()}
            trigger="click"
            open={open}
            placement="bottom"
            onOpenChange={handleOpenChange}
            arrow={false}
          >
            <button
              type="button"
              onClick={toggleDropdown}
              onBlur={handleFocusChange} // Add the onBlur event here
              className="flex w-full px-4 py-2 items-center font-Montserrat"
            >
              <div className="w-5/6">
                <div className=" text-left font-semibold text-sm font-Montserrat">
                  <label>
                    {label}
                  </label>
                </div>
                <div className="text-left text-xs font-Montserrat">
                  <span className="">
                    {bodyDataForsummary?.data?.Kilometers
                      ? bodyDataForsummary?.data?.Kilometers?.length > 10
                        ? bodyDataForsummary?.data?.Kilometers?.substring(
                          0,
                          10
                        ) + "..."
                        : bodyDataForsummary?.data?.Kilometers
                      : placeholder}
                  </span>
                </div>
              </div>
              <div className="w-2/6 pl-2 flex justify-center items-center font-Montserrat">
                <div className="flex items-center">
                  <svg
                    className={`w-3 h-3  ${open ? "rotate-[-180]" : ""}`}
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

export default KilometerFilter;
