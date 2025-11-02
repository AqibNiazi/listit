import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategory } from "../../../store/categorySlice";
import OtherContent from "./OtherContent";
import { useNavigate } from "react-router-dom";

const MotorsContent = () => {
  const navigate = useNavigate();
  const mainCategories = useSelector((state) => state?.category?.categoryData);
  const [shouldShowOtherContent, setShowOtherContent] = useState(false);
  const [hovertedCategoryData, setHoveredCategoryData] = useState(null);
  const [selectedCategoryName, setSelectedCategoryName] = useState("");
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchCategory(0));
  }, []);

  function HandleCategoryHover(data) {
    setShowOtherContent(true);
    setHoveredCategoryData(data);
    setSelectedCategoryName(data?.name);
  }

  return (
    <div className="mainMotorContentMain">
      {mainCategories?.map((items) => (
        <div key={items.id}>
          <div
            className="max-w-full"
            onMouseEnter={() => HandleCategoryHover(items)}
          >
            <p
              className="font-Montserrat px-[20px] py-[9px] hover:text-primary text-secondary text-[14px] font-bold cursor-pointer hover:bg-primaryLight"
              style={{
                backgroundColor:
                  selectedCategoryName === items?.name && "#C7DA3D26",
              }}
            >
              {items?.name}
            </p>
          </div>
        </div>
      ))}

      <p
        onClick={() => navigate("/ads-menu")}
        className="text-primary hover:underline cursor-pointer font-Montserrat font-bold p-[20px]  mt-[20px] border-[#626465] border-t-[1px] mx-[12px]"
      >
        Looking to sell your car?
      </p>
      <div className="otherContent">
        {shouldShowOtherContent && (
          <OtherContent
            shouldShowOtherContent={shouldShowOtherContent}
            hovertedCategoryData={hovertedCategoryData}
            parentCategory={selectedCategoryName}
          />
        )}
      </div>
    </div>
  );
};

export default MotorsContent;
