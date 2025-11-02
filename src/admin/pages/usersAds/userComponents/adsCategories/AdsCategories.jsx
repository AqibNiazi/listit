import React, { useEffect, useRef, useState } from "react";
import "./adscategories.css";
import Slider from "react-slick";
import { LeftArrows, RightArrows } from "@UI/Arrows";
import {
  GetSelectedAdState,
  setSelectedAd,
} from "../../../../store/slices/AdsSlice/selectedAdCategorySlice";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const AdsCategories = ({ counts }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const sliderRef = useRef(null);
  const [selectedItem, setSelectedItem] = useState(0);

  const selectedAdState = useSelector(GetSelectedAdState);
  const settings = {
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    variableWidth: false,
    slidesToScroll: 5,
    arrows: true,
    afterChange: (index) => handleItemClick(index),
    nextArrow: <RightArrows />,
    prevArrow: <LeftArrows />,

    responsive: [
      {
        breakpoint: 580,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,

          centerMode: false,
          variableWidth: false,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,

          centerMode: false,
          variableWidth: false,
        },
      },
      {
        breakpoint: 1000,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,

          centerMode: false,
          variableWidth: false,
        },
      },
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,

          centerMode: false,
          variableWidth: false,
        },
      },
      // Add more breakpoints as needed
    ],
  };
  function HandleGetAdClick(categoryName) {
    if (categoryName) {
      dispatch(setSelectedAd(categoryName));
    }
  }

  function GetCounts(type) {
    let count = 0;
    counts?.length > 0 &&
      counts?.forEach((items) => {
        if (items?._id === type) {
          count = items?.count;
        }
      });
    return count;
  }

  const handleItemClick = (index) => {
    console.log(index);
    setSelectedItem(index);
    sliderRef.current.slickGoTo(index);
  };
  return (
    <div className="adsCategoriesMain">
      <Slider {...settings} ref={sliderRef}>
        <div
          className={
            selectedAdState === "all"
              ? "adsSinglecategoryMain selectedCategory"
              : "adsSinglecategoryMain"
          }
          onClick={() => HandleGetAdClick("all")}
        >
          <span>All Posted Ads</span>
          <span>({GetCounts("All") || 0})</span>
        </div>
        <div
          className={
            selectedAdState === "active"
              ? "adsSinglecategoryMain selectedCategory"
              : "adsSinglecategoryMain"
          }
          onClick={() => HandleGetAdClick("active")}
        >
          <span>Active</span>
          <span>({GetCounts("Active") || 0})</span>
        </div>
        <div
          className={
            selectedAdState === "rejected"
              ? "adsSinglecategoryMain selectedCategory"
              : "adsSinglecategoryMain"
          }
          onClick={() => HandleGetAdClick("rejected")}
        >
          <span>Rejected</span>
          <span>({GetCounts("Rejected") || 0})</span>
        </div>
        <div
          className={
            selectedAdState === "pending"
              ? "adsSinglecategoryMain selectedCategory"
              : "adsSinglecategoryMain"
          }
          onClick={() => HandleGetAdClick("pending")}
        >
          <span>Under Review</span>
          <span>({GetCounts("Pending") || 0})</span>
        </div>
        {/* <div
          className={
            selectedAdState === "bad"
              ? "adsSinglecategoryMain selectedCategory"
              : "adsSinglecategoryMain"
          }
          onClick={() => HandleGetAdClick("bad")}
        >
          <span>Reported Ads</span>
          <span>({GetCounts("") || 0})</span>
        </div> */}
        <div
          className={
            selectedAdState === "expired"
              ? "adsSinglecategoryMain selectedCategory"
              : "adsSinglecategoryMain"
          }
          onClick={() => HandleGetAdClick("expired")}
        >
          <span>Expired</span>
          <span>({GetCounts("Expired") || 0})</span>
        </div>
        <div
          className={
            selectedAdState === "deleted"
              ? "adsSinglecategoryMain selectedCategory"
              : "adsSinglecategoryMain"
          }
          onClick={() => HandleGetAdClick("deleted")}
        >
          <span>Deleted</span>
          <span>({GetCounts("Deleted") || 0})</span>
        </div>
      </Slider>
    </div>
  );
};

export default AdsCategories;
