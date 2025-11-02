import React, { useState, useRef, useEffect } from "react";
import Drawer from "@mui/material/Drawer";
// import toast from "react-hot-toast";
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

const PriceFilter = ({ label, placeholder }) => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();
  const [isOpen, setIsOpen] = useState(false);
  const [fromPrice, setFromPrice] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isPriceButtonClicked, setIsPriceButtonClicked] = useState(false); // State for button click
  const [toPrice, setToPrice] = useState("");
  const dropdownRef = useRef(null);
  const dispatch = useDispatch();
  const filterValues = useSelector(filterValuesState);
  const bodyDataForsummary = useSelector(bodyDataForSummaryState);

  const [open, setOpen] = useState(false);
  // const hide = () => {
  //   setOpen(false);
  // };
  const handleOpenChange = (newOpen) => {
    setOpen(newOpen);
  };

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
    setIsPriceButtonClicked(false); // Reset filter button click state when closing the drawer
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const clearFilter = () => {
    setFromPrice(0);
    setToPrice(0);
    dispatch(setBodyDataForSummaryReducer({ key: "Price", value: "" }));
  };
  useEffect(() => {
    let { startPrice, endPrice } = filterValues?.Price;
    if (!startPrice && !endPrice) {
      setFromPrice("");
      setToPrice("");
    }
  }, [filterValues]);

  const applyFilter = () => {
    // Handle applying filter logic here
    console.log(fromPrice, toPrice);
    if (fromPrice && toPrice) {
      dispatch(
        setBodyDataForSummaryReducer({
          key: label,
          value: `${fromPrice}->${toPrice}`,
        })
      );
    } else {
      dispatch(
        setBodyDataForSummaryReducer({
          key: label,
          value: "",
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
        mainKey: "Price",
        mainKeyStart: { key: "startPrice", value: fromPrice },
        mainKeyEnd: { key: "endPrice", value: toPrice },
      })
    );
  }, [fromPrice, toPrice]);

  function HandleSetFromPrice(e) {
    const newValue = e.target.value.replace(/\D/g, ""); // \D matches any non-digit character
    if (newValue?.length >= 0) setFromPrice(newValue);
  }
  function HandleSettoPrice(e) {
    const newValue = e.target.value.replace(/\D/g, ""); // \D matches any non-digit character
    if (newValue?.length >= 0) setToPrice(newValue);
  }

  function GetContent() {
    return (
      <div className="text-center rounded-md bg-white focus:outline-none font-Montserrat">
        <div className="flex flex-col gap-4 p-4" ref={dropdownRef}>
          <div className="flex justify-between items-center block lg:hidden">
            <h2 className="ml-2 pt-2 text-lg font-bold font-Montserrat">
              {t("price")}
            </h2>

            <button
              className={`${lang === "ar" ? "flex justify-center items-center" : ""} px-2 w-10 h-10 mt-1 text-white bg-slate-900 rounded-full hover:bg-primary font-Montserrat`}
              onClick={() => setIsDrawerOpen(false)}
              dir={lang === "ar" ? "rtl" : ""}

            >
              {t("x")}
            </button>
          </div>
          <div className="flex justify-between items-center gap-2 font-Montserrat"
            dir={lang === "ar" ? "rtl" : ""}

          >
            <div className="flex flex-col">
              <label className={`${lang === "ar" ? "text-right" : ""} text-left font-Montserrat`}>{t("from")}:</label>
              <input
                type="text"
                value={
                  filterValues?.Price?.startPrice
                    ? filterValues?.Price?.startPrice?.replace(
                      /\B(?=(\d{3})+(?!\d))/g,
                      ","
                    )
                    : ""
                }
                onChange={(e) => HandleSetFromPrice(e)}
                className="border border-gray-300 rounded-md p-2 mr-1 w-full focus:outline-none"
                placeholder="0"
              />
            </div>
            <div className="flex flex-col">
              <label className={`${lang === "ar" ? "text-right" : ""} text-left font-Montserrat`}>{t("to")}:</label>
              <input
                type="text"
                value={
                  filterValues?.Price?.endPrice
                    ? filterValues?.Price?.endPrice?.replace(
                      /\B(?=(\d{3})+(?!\d))/g,
                      ","
                    )
                    : ""
                }
                onChange={(e) => HandleSettoPrice(e)}
                className="border border-gray-300 rounded-md p-2 w-full focus:outline-none font-Montserrat"
                placeholder={t("any")}
              />
            </div>
          </div>
          <div className="flex gap-4"
            dir={lang === "ar" ? "rtl" : ""}

          >
            <button
              onClick={clearFilter}
              className=" text-black py-2 px-6 rounded-md border border-secondary text-sm font-Montserrat "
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
    let pricedata = bodyDataForsummary?.data?.Price?.split("->");
    if (!pricedata) return;
    if (!pricedata[0]) return;
    if (pricedata?.length === 0) return;
    setToPrice(pricedata[1]);
    setFromPrice(pricedata[0]);
  }, [bodyDataForsummary]);
  return (
    <>
      {isMobile ? (
        <>
          <div className="relative w-full rounded-md border-2 ml-4 mt-1 font-Montserrat">
            <button
              type="button"
              onClick={() => {
                toggleDrawer();
              }}
              onBlur={handleFocusChange} // Add the onBlur event here
              // className="flex w-full pl-2  py-1 rounded-md"
              className={
                bodyDataForsummary?.data[label]
                  ? `flex w-full pl-2 pr-1 py-1 rounded-md items-center bg-primary`
                  : `flex w-full pl-2 pr-1 py-1 rounded-md items-center `
              }
            // onBlur={() => setIsPriceButtonClicked(false)} // Add the onBlur event here
            >
              <div className="w-5/6">
                <div className="text-left whitespace-nowrap text-sm font-Montserrat">
                  <label>
                    {bodyDataForsummary?.data?.Price
                      ? bodyDataForsummary?.data?.Price?.length > 10
                        ? bodyDataForsummary?.data?.Price?.substring(0, 10) +
                        "..."
                        : bodyDataForsummary?.data?.Price
                      : label}
                  </label>
                </div>
                {/* <div className="text-left">
                <span className="">{placeholder}</span>
              </div> */}
              </div>
              <div className="w-2/6  flex justify-center items-center font-Montserrat">
                <div className="flex items-center font-Montserrat">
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
              {GetContent()}
            </Drawer>
          </div>
        </>
      ) : (
        <>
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
                  <div className="text-left font-semibold text-sm font-Montserrat">
                    <label>{label}</label>
                  </div>
                  <div className="text-left text-xs font-Montserrat">
                    <span className="">
                      {bodyDataForsummary?.data?.Price
                        ? bodyDataForsummary?.data?.Price?.length > 10
                          ? bodyDataForsummary?.data?.Price?.substring(0, 10) +
                          "..."
                          : bodyDataForsummary?.data?.Price
                        : placeholder}
                    </span>
                  </div>
                </div>
                <div className="w-2/6  flex justify-center items-center font-Montserrat">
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
        </>
      )}
    </>
  );
};

export default PriceFilter;
