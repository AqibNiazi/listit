import React, { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon, faAngleDown, faAngleUp } from "@Asset";
import {
  bodyDataForSummaryState,
  setBodyDataForSummaryReducer,
} from "@store/adsDataSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
import { SettingsSharp } from "@mui/icons-material";
import cityData from "./cityData";
import { fetchAdsData } from "../../store/adsDataSlice";
import { CityFilterDataState, SetCity } from "../../store/cityFilterSlice";
const CityFilter = ({ className }) => {
  const { t } = useTranslate();
  const language = useSelector(languageState);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption2, setSelectedOption] = useState(null);
  const selectedOption = useSelector(CityFilterDataState);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const bodyDataForSummary = useSelector(bodyDataForSummaryState);

  const [options] = useState(cityData);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const selectOption = (option) => {
    setSelectedOption(option);
    dispatch(SetCity(option));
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

  function HandleFooterLocationClick(loc) {
    if (loc?.cityEn === "All Cities") {
      dispatch(setBodyDataForSummaryReducer({ key: "Emirates", value: "" }));
      dispatch(fetchAdsData({ query: loc?.cityEn }));
    } else {
      dispatch(
        setBodyDataForSummaryReducer({ key: "Emirates", value: loc?.cityEn })
      );
      dispatch(fetchAdsData({ query: loc?.cityEn }));
    }
  }

  useEffect(() => {
    if (!selectedOption) return;
    HandleFooterLocationClick(selectedOption);
  }, [selectedOption]);

  useEffect(() => {
    if (bodyDataForSummary?.data?.Emirates === "") return;
    if (bodyDataForSummary?.data?.Emirates) {
      let res = GetCityName(bodyDataForSummary?.data?.Emirates);

      setSelectedOption(res);
      dispatch(SetCity(res));
    } else {
      setSelectedOption({ cityEn: "All Cities", cityAr: "جميع المدن" });
      dispatch(SetCity({ cityEn: "All Cities", cityAr: "جميع المدن" }));
    }
  }, [bodyDataForSummary]);
  // useEffect(() => {
  //   if (language === "en") {
  //     setSelectedOption("Dubai");
  //     dispatch(
  //       setBodyDataForSummaryReducer({ key: "Emirates", value: "Dubai" })
  //     );
  //   } else {
  //     setSelectedOption("دبي");
  //     dispatch(
  //       setBodyDataForSummaryReducer({ key: "Emirates", value: "Dubai" })
  //     );
  //   }
  // }, [language]);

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

  return (
    <div className={`relative inline-block text-left ${className}`}>
      <div className="hover:text-primary">
        <button
          type="button"
          onBlur={handleFocusChange}
          onClick={toggleDropdown}
          className=" text-secondary  font-normal  py-2 px-2 lg:min-w-max  inline-flex items-center whitespace-normal"
        >
          {language === "en" ? selectedOption?.cityEn : selectedOption?.cityAr}
          <FontAwesomeIcon
            icon={isOpen ? faAngleUp : faAngleDown}
            className={`${
              language === "en" ? "pl-1" : "pr-1"
            } w-4 h-4 text-inherit`}
          />
        </button>
      </div>

      {isOpen && (
        <div
          className={`${
            isOpen ? "fixed inset-0 z-50 lg:h-fit lg:mt-10" : ""
          } origin-top-left lg:absolute mb-4 md:left-0 lg:w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10`}
        >
          <hr className="border-gray-200" />
          <div
            role="menu"
            ref={dropdownRef}
            aria-orientation="vertical"
            aria-labelledby="options-menu"
          >
            {options?.map((option, index) => (
              <React.Fragment key={index}>
                <button
                  key={index}
                  onClick={() => selectOption(option)}
                  className={`${
                    language === "en" ? "text-left" : "text-right"
                  } block px-5 lg:px-4 py-4 lg:py-2 text-xl lg:text-sm text-secondary font-Montserrat hover:bg-primary  hover:text-white w-full`}
                  role="menuitem"
                >
                  {language === "en" ? option?.cityEn : option?.cityAr}
                </button>
                {index !== options.length - 1 && (
                  <hr className="border-gray-200" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CityFilter;
