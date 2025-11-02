import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import dots from "../../../../assets/Icons/dots2.svg";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { emptySearches } from "@Asset";
import NoImage from "../../../../admin/assets/icons/noimage.svg";
import moment from "moment";
import {
  setAdvanceFiltersinBodyData,
  unSetBodyDataForSummaryReducer,
} from "@store/adsDataSlice";
import { useDispatch, useSelector } from "react-redux";
import { Loader } from "@UI";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";
import { getTranslatedValueWithAr, getTranslatedValue, TimeAgo } from "@helper";
import { Flex } from "antd";

const MySearchesModal = ({ data, loading, hide }) => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();

  const [favData, setFavResult] = useState([]);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const navigate = useNavigate();
  const dispatch = useDispatch();
  useEffect(() => {
    setFavResult(data);
  }, [data]);
  function GetImg(item) {
    if (item?.Pictures) {
      return item?.Pictures;
    } else {
      return NoImage;
    }
  }
  function GetTitle(item) {
    let title = null;
    item?.data?.forEach((items) => {
      if (items?.name === "Title") {
        // title =  items.value;
        // title = getTranslatedValue(lang, items, "value");
        title = getTranslatedValueWithAr(lang, items, "value");
      }
    });
    if (title) {
      if (title.length > 30) {
        return title?.substring(0, 30) + " . . .";
      } else {
        return title;
      }
    }
  }
  function GetPrice(item) {
    let price = "";
    item?.data?.forEach((items) => {
      if (items?.name === "Price") {
        price = items.value;
      }
    });
    if (price) {
      return price;
    } else {
      return 0;
    }
  }
  function GetLocation(item) {
    let location = "";
    item?.data?.forEach((item) => {
      if (item?.name === "Add Location") {
        location = item?.value;
      }
    });
    if (location) {
      return location;
    }
  }

  const GetDate = (items) => {
    if (items?.Time) {
      return moment(items?.Time).format("MMM D");
    }
  };
  const GoToListing = (data) => {
    dispatch(unSetBodyDataForSummaryReducer());
    let prepareData = {};
    if (data?.Value) {
      data?.Value?.split("~")?.forEach((item) => {
        let temp = item?.split(":");
        prepareData = { ...prepareData, [temp[0]]: temp[1] };
      });
    }
    dispatch(setAdvanceFiltersinBodyData(prepareData));
    if (prepareData?.Category) {
      navigate(`/car-listing/${prepareData?.Category}`);
    } else {
      navigate(`/car-listing/All`);
    }
    hide();
  };
  return (
    <div className="bg-white text-black min-w-[300px] max-w-[500px]">
      <div className="p-2">
        <div
          className={`${
            lang === "ar" ? "justify-end" : ""
          } flex items-center font-Montserrat`}
        >
          <span className="heading">
            {t("my_searches")} ({data?.length || 0})
          </span>
        </div>

        <div>
          {!loading ? (
            data?.length > 0 ? (
              data?.map((items, index) => (
                <div
                  className="favItem cursor-pointer"
                  key={index}
                  onClick={() => GoToListing(items)}
                  dir={lang === "ar" ? "rtl" : "ltr"}
                >
                  <div className="favItemLeft">
                    <img src={GetImg(items)} alt="carss" />
                  </div>
                  <div className="favItemRight mr-[14px]">
                    <div className="notItemRight_Top">
                      <span>{GetTitle(items)}</span>
                    </div>
                    <div>
                      <span className="font-Montserrat text-[16px] font-semibold">
                        {items?.Name}
                      </span>
                    </div>
                    <span className="notificatonTime ">
                      {TimeAgo(lang, items?.Time)}
                      {/* {GetDate(items)} */}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="w-full flex flex-col items-center justify-center">
                <div className="flex justify-center w-full h-full mb-2">
                  <img
                    src={emptySearches}
                    alt="no data"
                    className="w-32 h-full"
                  />
                </div>
                <span className="font-Montserrat font-medium text-sm">
                  {t("you_have_no_saved_searches_yet")}
                </span>
              </div>
            )
          ) : (
            <div className="h-[200px] flex justify-center items-center">
              <Loader width="20" height="20" />
            </div>
          )}
        </div>
      </div>
      <div className="text-center border-t border-gray-200 pt-3">
        <span
          className="text-primary font-semibold text-base font-Montserrat capitalize cursor-pointer"
          onClick={() => {
            navigate("/my-searches");
            hide();
          }}
        >
          {t("view_all_searches")}
        </span>
      </div>
    </div>
  );
};

export default MySearchesModal;
