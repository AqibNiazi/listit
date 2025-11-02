import React, { useState, useRef, useEffect } from "react";
import Drawer from "@mui/material/Drawer";
import {
  bodyDataForSummaryState,
  setBodyDataForSummaryReducer,
} from "../../../../store/adsDataSlice";
import { useDispatch, useSelector } from "react-redux";
import { Popover } from "antd";
import { languageState } from "@store/translationSlice";
import {
  attributeIdState,
  dependentDataState,
  modelattributeIdState,
  modelreloadIDState,
  reloadIDState,
  setControlIds,
} from "../../../../store/FilterControlRefresh";

const TrimFilter = ({
  label,
  placeholder,
  options,
  loader,
  labelAr,
  mainItem,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isButtonClicked, setIsButtonClicked] = useState(false); // State for button click
  const bodyDataForsummary = useSelector(bodyDataForSummaryState);
  const reloadID = useSelector(modelreloadIDState);
  const attributeId = useSelector(modelattributeIdState);
  const dependentData = useSelector(dependentDataState);

  const dropdownRef = useRef(null);
  const language = useSelector(languageState);
  const [searchValue, setSearchValue] = useState("");
  const [filteredOptions, setFilteredOptions] = useState(options);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [allOption, setAllData] = useState(null);
  const hide = () => {
    setOpen(false);
  };
  const handleOpenChange = (newOpen) => {
    setOpen(newOpen);
  };

  const handleSearchChange = (event) => {
    const inputValue = event.target.value;
    setSearchValue(inputValue);

    // Filter options based on the input value
    const filtered = options.filter((option) =>
      option.toLowerCase().includes(inputValue.toLowerCase())
    );
    setFilteredOptions(filtered);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setSearchValue(""); // Reset search value when closing the drawer
  };

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const selectOption = (option, allData) => {
    setAllData(allData);
    setSelectedOption(option);
    dispatch(setBodyDataForSummaryReducer({ key: label, value: option }));

    setIsOpen(false);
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
    if (mainItem?.categoryFieldName === "Make") {
      if (allOption) {
        if (allOption?.reloadCategoryfieldId !== 0) {
          dispatch(
            setControlIds([
              allOption?.reloadCategoryfieldId,
              allOption?.attributeId,
            ])
          );
        }
      }
    }
  }, [mainItem, allOption]);

  if (!reloadID && !attributeId) {
    if (mainItem) {
      if (dependentData?.includes(mainItem?.CategoryFieldID)) {
        return;
      }
    }
  }

  function GetContent() {
    return (
      <div className={"text-center rounded-md bg-white focus:outline-none"}>
        <div
          className="cityModal flex flex-col gap-1 p-2 font-Montserrat overflow-y-auto h-[50vh] md:h-[250px] w-[100%] md:w-[200px]"
          role="menu"
          aria-labelledby="options-menu"
          tabIndex={0} // Add tabindex to make it focusable
        >
          {!loader
            ? options?.map(
                (option, index) =>
                  mainItem?.categoryFieldName !== "Make" &&
                  mainItem?.CategoryFieldID === reloadID &&
                  option?.reloadByFieldIds === attributeId && (
                    <button
                      key={index}
                      onClick={() =>
                        selectOption(option?.attributeName, option)
                      }
                      className={
                        typeof bodyDataForsummary?.data !== "undefined" &&
                        bodyDataForsummary?.data[label] ===
                          option?.attributeName
                          ? "w-full font-Montserrat py-2 hover:font-bold text-xs bg-primary text-white text-left"
                          : "w-full font-Montserrat py-2 hover:font-bold text-xs text-black hover:bg-primary hover:text-white text-left"
                      }
                      role="menuitem"
                    >
                      {language === "en"
                        ? option?.attributeName
                        : option?.attributeNameAr}
                    </button>
                  )
              )
            : "loading..."}
        </div>
      </div>
    );
  }

  return (
    <>
      {isMobile ? (
        <div className={"relative w-full rounded-md border-2 ml-3 mt-1"}>
          <button
            type="button"
            // onClick={toggleDropdown}
            onClick={() => {
              toggleDrawer();
            }}
            className={
              bodyDataForsummary?.data[label] === selectedOption
                ? `flex w-full pl-2 pr-1 py-1 rounded-md items-center bg-primary`
                : `flex w-full pl-2 pr-1 py-1 rounded-md items-center `
            }
            onBlur={handleFocusChange} // Add the onBlur event here
            // className="flex w-full px-2 py-1"
          >
            <div className="w-5/6">
              {/* <div className="text-left">
                <label>{label}</label>
              </div> */}
              <div className="text-left font-Montserrat whitespace-nowrap text-sm">
                {bodyDataForsummary?.data[label] ? (
                  <span className="font-Montserrat">
                    {bodyDataForsummary?.data[label]}
                  </span>
                ) : (
                  <span className="font-Montserrat">
                    {language === "en" ? label : labelAr}
                  </span>
                )}
              </div>
              {/* <div className="text-left">
                {selectedOption || isOpen ? (
                  <span className="">{selectedOption || "Alfa Romeo"}</span>
                ) : (
                  <span className="">{placeholder}</span>
                )}
              </div> */}
            </div>
            <div className="w-2/6  flex justify-center items-center">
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
            // onClose={() => setIsDrawerOpen(false)}
            onClose={handleCloseDrawer}
          >
            <div
              className="flex flex-col gap-1 pl-2 pr-2 pb-2 w-full"
              role="menu"
              aria-labelledby="options-menu"
              ref={dropdownRef} // Assign the ref to the wrapping div
              style={{
                minHeight: "60vh",
                maxHeight: "60vh",
                overflowX: "hidden",
              }}
              tabIndex={0} // Add tabindex to make it focusable
            >
              <div className="flex justify-between items-center">
                <h2 className="ml-3 pt-2 text-lg font-bold">Make</h2>

                <button
                  className="px-2 w-8 h-8 mt-1 text-white bg-slate-900 rounded-full hover:bg-primary"
                  onClick={() => setIsDrawerOpen(false)}
                >
                  X
                </button>
              </div>
              <hr className="border-gray-300 mx-1 mb-2" />
              {/* <input
                type="text"
                placeholder="e.g. Suzuki"
                className="w-full px-2 py-2 border border-gray-300 rounded-md my-1"
                onChange={handleSearchChange}
                value={searchValue}
              /> */}

              {/* <hr className="border-gray-300 my-1 mx-3" /> */}
              {/* {filteredOptions.map((option, index) => (
                <>
                  <button
                    key={index}
                    onClick={() => {
                      selectOption(option);
                      setIsButtonClicked(true); // Set button click state}
                      setIsDrawerOpen(false);
                    }}
                    // className="w-full py-1 px-2 text-base text-left mx-3 hover:font-bold  text-black hover:bg-primary hover:text-white"
                    className={`w-full py-1 px-2 text-base text-left mx-3 hover:font-bold text-black hover:bg-primary hover:text-white transition-colors duration-300 ${
                      selectedOption === option
                        ? "font-bold text-primary" // Apply styles for selected option
                        : ""
                    }`}
                    role="menuitem"
                  >
                    {option}
                  </button>
                  <hr className="border-gray-300 my-1 mx-3" />
                </>
              ))} */}
              {GetContent()}
            </div>
          </Drawer>
        </div>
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
            placement="bottom"
            onOpenChange={handleOpenChange}
          >
            <button
              type="button"
              onClick={toggleDropdown}
              onBlur={handleFocusChange} // Add the onBlur event here
              className="flex w-full px-4 py-2 items-center"
            >
              <div className="w-5/6">
                <div className="text-left font-Montserrat font-semibold whitespace-nowrap text-sm">
                  <label>
                    {language === "en" ? label : labelAr}
                    {/* {language === "en"
                      ? label?.length > 10
                        ? label?.substring(0, 10) + "..."
                        : label
                      : labelAr?.length > 10
                      ? label?.substring(0, 10) + "..."
                      : labelAr} */}
                  </label>
                </div>
                <div className="text-left font-Montserrat text-xs whitespace-nowrap">
                  {bodyDataForsummary?.data[label] ? (
                    <span className="">
                      {bodyDataForsummary?.data[label]?.length > 10
                        ? bodyDataForsummary?.data[label]?.substring(0, 10) +
                          "..."
                        : bodyDataForsummary?.data[label]}
                    </span>
                  ) : (
                    <span className="">
                      {placeholder?.length > 11
                        ? placeholder?.substring(0, 11) + "..."
                        : placeholder}
                    </span>
                  )}
                </div>
              </div>
              <div className="w-2/6 pl-2 flex justify-center items-center">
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

export default TrimFilter;
