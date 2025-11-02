import React, { useState, useRef, useEffect } from "react";
import Drawer from "@mui/material/Drawer";
import {
  bodyDataForSummaryState,
  setBodyDataForSummaryReducer,
} from "../../../../store/adsDataSlice";
import { useDispatch, useSelector } from "react-redux";
import { DatePicker, Popover } from "antd";
import {
  filterValuesState,
  setPriceFilterValue,
} from "../../../../store/filtersValuesSlice";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
import dayjs from "dayjs";
const { RangePicker } = DatePicker;
const YearFilter = ({ label, placeholder }) => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();
  const [isOpen, setIsOpen] = useState(false);
  const [fromYear, setFromYear] = useState(""); // Set initial 'from' year
  const [toYear, setToYear] = useState(""); // Set initial 'to' year
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isButtonClicked, setIsButtonClicked] = useState(false); // State for button click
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

  const dropdownRef = useRef(null);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
    setIsButtonClicked(false); // Reset filter button click state when closing the drawer
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const clearFilter = () => {
    setFromYear(0); // Reset 'from' year to default
    setToYear(0); // Reset 'to' year to default
    dispatch(setBodyDataForSummaryReducer({ key: "Year", value: "" }));
  };

  useEffect(() => {
    dispatch(
      setPriceFilterValue({
        mainKey: "Year",
        mainKeyStart: { key: "startYear", value: fromYear },
        mainKeyEnd: { key: "endYear", value: toYear },
      })
    );
  }, [toYear, fromYear]);
  useEffect(() => {
    let { startYear, endYear } = filterValues?.Year;
    if (!startYear && !endYear) {
      setFromYear("");
      setToYear("");
    }
  }, [filterValues]);

  const applyFilter = () => {
    // Handle applying filter logic here
    if (fromYear && toYear) {
      dispatch(
        setBodyDataForSummaryReducer({
          key: label,
          value: `${filterValues?.Year?.startYear}->${filterValues?.Year?.endYear}`,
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

  function HandleSetFromYear(e) {
    const newValue = e.target.value.replace(/\D/g, ""); // \D matches any non-digit character
    if (newValue?.length <= 4 && newValue?.length >= 0) setFromYear(newValue);
  }
  function HandleSettoYear(e) {
    const newValue = e.target.value.replace(/\D/g, ""); // \D matches any non-digit character
    if (newValue?.length <= 4 && newValue?.length >= 0) setToYear(newValue);
  }
  const PickerChange = (val) => {
    if (val?.length === 2) {
      console.log("val", val);
      setFromYear(val[0]?.$y);
      setToYear(val[1]?.$y);
    }
  };
  const GetValueDefault = () => {
    if (toYear && fromYear) {
      const maxyear = dayjs(String(toYear));
      const minYear = dayjs(String(fromYear));
      const maxDate = maxyear.endOf("year");
      const minDate = minYear.startOf("year");
      console.log("default", [minYear, maxyear]);
      return [minDate, maxDate];
    } else {
      return [];
    }
  };
  function GetContent() {
    return (
      <div className=" text-center  rounded-md   bg-whitetext-secondary ring-opacity-5 focus:outline-none font-Montserrat">
        <div className="flex flex-col gap-4 p-4 w-full font-Montserrat">
          <div className="flex justify-between items-center block lg:hidden font-Montserrat">
            <h2 className="ml-2 pt-2 text-lg font-bold font-Montserrat">
              {t("year")}
            </h2>

            <button
              className={`${
                lang === "ar" ? "flex justify-center items-center" : ""
              } px-2 w-10 h-10 mt-1 text-white bg-slate-900 rounded-full hover:bg-primary font-Montserrat`}
              onClick={() => setIsDrawerOpen(false)}
              dir={lang === "ar" ? "rtl" : ""}
            >
              {t("x")}
            </button>
          </div>
          <div
            className="flex justify-between items-center gap-2 font-Montserrat"
            dir={lang === "ar" ? "rtl" : ""}
          >
            {/* <div className="flex flex-col relative">
              <label
                className={`${
                  lang === "ar" ? "text-right" : ""
                } text-left font-Montserrat`}
              >
                {t("from")}:
              </label>
              <input
                type="text"
                value={filterValues?.Year?.startYear}
                onChange={(e) => HandleSetFromYear(e)}
                className="border border-gray-300 rounded-md p-2 w-full mr-1 focus:outline-none font-Montserrat"
              />
              <DatePicker picker="year" />
              <span className="text-[10px] text-red-500 absolute top-[54px]">
                date should be smaller
              </span>
            </div> */}
            {/* <div className="flex flex-col relative">
              <label
                className={`${
                  lang === "ar" ? "text-right" : ""
                } text-left font-Montserrat`}
              >
                {t("to")}:
              </label>
              <input
                type="text"
                value={filterValues?.Year?.endYear}
                onChange={(e) => HandleSettoYear(e)}
                className="border border-gray-300 rounded-md p-2 w-full focus:outline-none font-Montserrat"
              />
              <DatePicker picker="year" />
              <span className="text-[10px] text-red-500 absolute top-[54px]">
                date should be smaller
              </span>
            </div> */}
            <RangePicker
              picker="year"
              onChange={PickerChange}
              value={GetValueDefault()}
              popupClassName="ant-picker-panel-container"
              popupStyle={{ width: isMobile ? "300px" : "" }}
            />
          </div>
          <div className="flex gap-4" dir={lang === "ar" ? "rtl" : ""}>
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
    let pricedata = bodyDataForsummary?.data?.Year?.split("->");
    if (!pricedata) return;
    if (!pricedata[0]) return;
    if (pricedata?.length === 0) return;
    setToYear(pricedata[1]);
    setFromYear(pricedata[0]);
  }, [bodyDataForsummary]);
  return (
    <>
      {isMobile ? (
        <div className="relative w-full rounded-md border-2 ml-5 mt-1 font-Montserrat">
          <button
            type="button"
            onClick={() => {
              toggleDrawer();
            }}
            onBlur={handleFocusChange} // Add the onBlur event here
            className={
              bodyDataForsummary?.data[label]
                ? `flex w-full pl-2 pr-1 py-1 rounded-md items-center bg-primary`
                : `flex w-full pl-2 pr-1 py-1 rounded-md items-center `
            }
          >
            <div className="w-6/6 font-Montserrat">
              <div className="text-left whitespace-nowrap text-sm font-Montserrat">
                <label>
                  {bodyDataForsummary?.data?.Year
                    ? bodyDataForsummary?.data?.Year?.length > 10
                      ? bodyDataForsummary?.data?.Year?.substring(0, 10) + "..."
                      : bodyDataForsummary?.data?.Year
                    : label}
                </label>
              </div>
              {/* <div className="text-left">
                <span className="">{placeholder}</span>
              </div> */}
            </div>
            <div className="w-4/6  flex justify-center items-center font-Montserrat">
              <div className="flex items-center font-Montserrat">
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
            {/* {isOpen && (
            <div className="origin-top-left absolute text-center left-0 mt-2 rounded-md shadow-lg shadow-gray-400 bg-white ring-1 ring-sectext-secondary ring-opacity-5 focus:outline-none z-10  "> */}
            {/* <div
              className="flex flex-col gap-1 pl-2 pr-2 pb-2 w-full "
              ref={dropdownRef}
            >
              <div className="flex justify-between items-center">
                <h2 className="ml-2 pt-2 text-lg font-bold">Year</h2>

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
                    value={fromYear}
                    onChange={(e) => setFromYear(parseInt(e.target.value))}
                    className="border border-gray-300 rounded-md p-2 w-40 mr-1 focus:outline-none"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-left">To:</label>
                  <input
                    type="number"
                    value={toYear}
                    onChange={(e) => setToYear(parseInt(e.target.value))}
                    className="border border-gray-300 rounded-md p-2 w-40 focus:outline-none"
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
                  // onClick={applyFilter}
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
                className="flex w-full px-4 py-2 items-center font-Montserrat"
                onClick={toggleDropdown}
                onBlur={handleFocusChange}
              >
                <div className="w-5/6">
                  <div className="text-left font-semibold text-sm font-Montserrat">
                    <label>{label}</label>
                  </div>
                  <div className="text-left text-xs">
                    <span className="">
                      {bodyDataForsummary?.data?.Year
                        ? bodyDataForsummary?.data?.Year?.length > 10
                          ? bodyDataForsummary?.data?.Year?.substring(0, 10) +
                            "..."
                          : bodyDataForsummary?.data?.Year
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

export default YearFilter;
