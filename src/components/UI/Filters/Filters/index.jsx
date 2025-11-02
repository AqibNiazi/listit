import React, { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon, faSliders } from "@Asset";
// import Popover from "@mui/material/Popover";
import { Input, Checkbox, Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { SearchOutlined } from "@ant-design/icons";
import "./advancedeFilters.css";
import Drawer from "@mui/material/Drawer";
import { Popover } from "antd";

import {
  ClearAdvanceFilterReducer,
  filterValuesState,
  setSingleFilters,
  setadvanceFiltersState,
} from "../../../../store/filtersValuesSlice";
import {
  setAdvanceFiltersinBodyData,
  setBodyDataForSummaryReducer,
} from "../../../../store/adsDataSlice";
import { languageState } from "@store/translationSlice";
import {
  attributeIdState,
  dependentDataState,
  reloadIDState,
} from "../../../../store/FilterControlRefresh";
import useTranslate from "@hooks/useTranslate";

const Filters = ({ label, placeholder, filterValues }) => {
  const { t } = useTranslate();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [advancedFilters, setAdvancedFiltersValues] = useState([]);
  const adfilterStoreState = useSelector(filterValuesState);
  const language = useSelector(languageState);
  const reloadID = useSelector(reloadIDState);
  const attributeId = useSelector(attributeIdState);
  const dependentData = useSelector(dependentDataState);

  const bodyDataForsummary = useSelector(
    (state) => state.adsData.bodyDataForSummary
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const dispatch = useDispatch();
  const [openantd, setOpen] = useState(false);
  const hide = () => {
    setOpen(false);
  };
  const handleOpenChange = (newOpen) => {
    setOpen(newOpen);
  };

  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const HandleArrowDirection = () => {
    setIsOpen(!isOpen);
  };

  const handleClose = () => {
    setIsOpen(false);
    setAnchorEl(null);
  };
  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  useEffect(() => {
    setAdvancedFilters();
  }, [filterValues]);
  const setAdvancedFilters = () => {
    let tempArr = [];
    let arr = filterValues || [];
    arr?.length > 0 &&
      arr?.map((items, index) => {
        if (
          items?.categoryFieldName !== "Emirates" &&
          items?.categoryFieldName !== "Make" &&
          items?.categoryFieldName !== "Model" &&
          items?.categoryFieldName !== "Trim"
        ) {
          tempArr.push(items);
        }
      });
    setAdvancedFiltersValues([...tempArr]);
  };
  useEffect(() => {
    console.log("advancedFilters", advancedFilters);
  }, [advancedFilters]);
  const id = open ? "simple-popover" : undefined;

  const options = [];

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 769);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 769);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  function HandleAdvanceFilterClick(key, value) {
    dispatch(setadvanceFiltersState({ key, value }));
  }
  function KeywordInputChange(key, value) {
    dispatch(setSingleFilters({ key, value }));
  }

  function HandleAdvanceFilterApply() {
    dispatch(
      setBodyDataForSummaryReducer({
        key: "Title",
        value: adfilterStoreState?.Title,
      })
    );
    dispatch(
      setAdvanceFiltersinBodyData(adfilterStoreState?.advancedFiltersState)
    );
  }
  function ClearAdvanceFilters() {
    let body = { Title: "" };
    advancedFilters?.forEach((item) => {
      body[item[0]] = "";
    });

    dispatch(setAdvanceFiltersinBodyData(body));
    dispatch(setSingleFilters({ key: "Title", value: "" }));
    dispatch(ClearAdvanceFilterReducer());
  }

  const GetData = (items, item, ind) => {
    if (dependentData?.includes(items?.CategoryFieldID)) {
      if (
        items?.CategoryFieldID === reloadID &&
        item?.reloadByFieldIds === attributeId
      ) {
        return (
          <div
            key={ind}
            className={
              adfilterStoreState?.advancedFiltersState?.[
                items?.categoryFieldName
              ] === item?.attributeName
                ? "bg-primary text-white border-primary cursor-pointer"
                : "hover:text-primary hover:border-primary cursor-pointer"
            }
            onClick={() =>
              HandleAdvanceFilterClick(
                items?.categoryFieldName,
                item?.attributeName
              )
            }
          >
            {language === "en" ? item?.attributeName : item?.attributeNameAr}
          </div>
        );
      }
    } else {
      return (
        <div
          key={ind}
          className={
            adfilterStoreState?.advancedFiltersState?.[
              items?.categoryFieldName
            ] === item?.attributeName
              ? "bg-primary text-white border-primary cursor-pointer"
              : "hover:text-primary hover:border-primary cursor-pointer"
          }
          onClick={() =>
            HandleAdvanceFilterClick(
              items?.categoryFieldName,
              item?.attributeName
            )
          }
        >
          {language === "en" ? item?.attributeName : item?.attributeNameAr}
        </div>
      );
    }
  };

  function GetContent() {
    return (
      <div
        className="advancedFilterMain font-Montserrat"
        dir={language === "ar" ? "rtl" : ""}
      >
        <div>
          <h2
            className={`${
              language === "ar" ? "flex justify-start" : "justify-end"
            } adFiltersHeading font-Montserrat`}
            // dir={language === "ar" ? "rtl" : ""}
          >
            {t("keyword")}
          </h2>
          <div>
            <Input
              placeholder={t("enter_title")}
              className="py-[8px] px-[16px] keywordInput font-Montserrat"
              prefix={<SearchOutlined />}
              onChange={(e) => KeywordInputChange("Title", e.target.value)}
              value={adfilterStoreState?.Title || ""}
            />
          </div>
        </div>
        {advancedFilters?.length > 0 &&
          advancedFilters?.map((items, index) => (
            <div key={index}>
              <h2 className="adFiltersHeading font-Montserrat">
                {language === "en"
                  ? items?.categoryFieldName
                  : items?.categoryFieldNameArabic}
              </h2>

              {
                <div className="adFiltersValues">
                  {items?.Attributes?.length > 0 &&
                    items?.Attributes?.map((item, ind) =>
                      GetData(items, item, ind)
                    )}
                </div>
              }
            </div>
          ))}

        <div
          className="advancedFiltersBtns sticky bottom-[-25px] bg-white"
          dir={language === "ar" ? "rtl" : ""}
        >
          <Button
            className="w-[40%] py-[10px] advanceclearBtn"
            onClick={ClearAdvanceFilters}
          >
            {t("clear")}
          </Button>
          <Button
            type="primary"
            className="bg-primary w-[60%] py-[8px] applybtn"
            onClick={HandleAdvanceFilterApply}
          >
            {t("apply")}
          </Button>
        </div>
      </div>
    );
  }
  return (
    <>
      <div
        className={
          bodyDataForsummary?.data?.Title ||
          Object.values(adfilterStoreState?.advancedFiltersState)?.length > 0
            ? "relative max-w-48 rounded-md  border-r-2 md:border-r-0 bg-primary hover:rounded-xl"
            : "relative max-w-48 rounded-md  border-r-2 md:border-r-0 hover:bg-gray-100 hover:rounded-xl"
        }
        onClick={HandleArrowDirection}
      >
        <Popover
          content={!isMobile && GetContent()}
          placement="bottomRight"
          arrow={false}
          trigger={"click"}
          open={openantd}
          onOpenChange={handleOpenChange}
        >
          <button
            type="button"
            className="flex w-full gap-4 px-4 py-2 items-center font-Montserrat"
            onClick={(e) => {
              isMobile ? toggleDrawer() : handleClick(e);
            }}
          >
            <div className="w-5/6">
              <div className="text-left md:font-semibold text-sm font-Montserrat">
                <label>{language === "en" ? label : "المرشحات"}</label>
              </div>
              <div className="text-left text-xs hidden md:block whitespace-nowrap font-Montserrat">
                <span className="font-Montserrat">
                  {language === "en" ? "Advanced filters" : "مرشحات متقدمة"}
                </span>
              </div>
            </div>
            <div className="flex justify-center items-center h-[fit-content] font-Montserrat">
              <div className="flex items-center">
                <svg
                  className={`w-3 h-3`}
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
                    d={
                      openantd || isDrawerOpen ? "M1 5l4-4 4 4" : "M1 1l4 4 4-4"
                    }
                  />
                </svg>
              </div>
            </div>
          </button>
        </Popover>
      </div>
      {isMobile && (
        <div>
          <Drawer
            anchor="bottom"
            open={isDrawerOpen}
            onClose={() => setIsDrawerOpen(false)}
          >
            <div className="advancedFilterMainMob">
              <div dir={`${language === "en" ? "ltr" : "rtl"}`}>
                <h2 className="adFiltersHeading font-Montserrat">
                  {t("keyword")}
                </h2>
                <div>
                  <Input
                    placeholder={t("enter_title")}
                    className="py-[12px] px-[16px] keywordInput font-Montserrat"
                    prefix={<SearchOutlined />}
                    onChange={(e) =>
                      KeywordInputChange("Title", e.target.value)
                    }
                    value={adfilterStoreState?.Title || ""}
                  />
                </div>
              </div>
              {advancedFilters?.length > 0 &&
                advancedFilters?.map((items, index) => (
                  <div key={index}>
                    <h2 className="adFiltersHeading font-Montserrat">
                      {language === "en"
                        ? items?.categoryFieldName
                        : items?.categoryFieldNameArabic}
                    </h2>
                    <div className="adFiltersValues">
                      {items?.Attributes?.length > 0 &&
                        items?.Attributes?.map((item, ind) => (
                          <div
                            key={ind}
                            className={
                              adfilterStoreState?.advancedFiltersState?.[
                                items?.categoryFieldName
                              ] === item?.attributeName
                                ? "bg-primary text-white border-primary cursor-pointer"
                                : "hover:text-primary hover:border-primary cursor-pointer"
                            }
                            onClick={() =>
                              HandleAdvanceFilterClick(
                                items?.categoryFieldName,
                                item?.attributeName
                              )
                            }
                          >
                            {language === "en"
                              ? item?.attributeName
                              : item?.attributeNameAr}
                          </div>
                        ))}
                    </div>
                  </div>
                ))}

              <div className="advancedFiltersBtns sticky bottom-[-25px] bg-white">
                <Button
                  className="w-[40%] py-[10px] advanceclearBtn"
                  onClick={ClearAdvanceFilters}
                >
                  Clear
                </Button>
                <Button
                  type="primary"
                  className="bg-primary w-[60%] py-[8px] applybtn"
                  onClick={HandleAdvanceFilterApply}
                >
                  Apply
                </Button>
              </div>
            </div>
          </Drawer>
        </div>
      )}
    </>
  );
};

export default Filters;
