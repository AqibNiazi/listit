import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setBodyDataForSummaryReducer } from "@store/adsDataSlice";
import { languageState } from "../../../store/translationSlice";
const LocationList = ({ title, locations }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const lang = useSelector(languageState);
  function HandleFooterLocationClick(loc) {
    dispatch(
      setBodyDataForSummaryReducer({ key: "Emirates", value: loc?.cityEn })
    );
    navigate("/car-listing/All");
  }
  return (
    <div className="flex flex-col justify-start  mx-4 xl:mx-2">
      <h5 className="mb-2.5 font-Montserrat  text-secondary font-semibold text-lg">
        {title}
      </h5>
      <ul className="mb-0 list-none">
        {locations?.map((location, index) => (
          <li
            key={index}
            className="font-Montserrat font-normal text-secondary hover:text-primary my-1 cursor-pointer"
            onClick={() => HandleFooterLocationClick(location)}
          >
            {index !== 0 &&
              (lang === "en" ? location?.cityEn : location?.cityAr)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LocationList;
