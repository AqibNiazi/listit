import React, { useState, useEffect, Fragment } from "react";
import { RightArrow, BreadCrumbs } from "@UI";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  addSelectedMainCategory,
  addSelectedCategory,
  fetchCategory,
  addSelectedCategoryId,
} from "@store/categorySlice";
import { Hourglass } from "react-loader-spinner";
import { fetchCustomFields } from "@store/customFieldSlice";
import { setAdsSummary, setAdsDetails } from "@store/adsSlice";

import useTranslate from "@hooks/useTranslate"; //(import hook)

import { languageState } from "@store/translationSlice";
const MenuItems = () => {
  const [categories, setCategories] = useState([]);
  const { t } = useTranslate();
  const breadcrumlinks = useSelector(
    (state) => state?.category?.selectedCategory
  );
  const language = useSelector(languageState);
  const mainCategories = useSelector((state) => state?.category?.categoryData);
  const status = useSelector((state) => state?.category?.status);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    dispatch(setAdsSummary([]));
    dispatch(setAdsDetails([]));
  }, [dispatch]);

  useEffect(() => {
    if (categories?.length > 0) {
      dispatch(addSelectedMainCategory(categories));
    }
  }, [categories, dispatch]);

  const handleCategory = (items) => {
    setCategories((prevCategories) => [...prevCategories, items]);
    dispatch(addSelectedMainCategory([...categories, items]));
    dispatch(addSelectedCategory(items));
    dispatch(fetchCategory(items?.id));
    // Dispatch actions before navigation
    if (items?.is_parent === false) {
      dispatch(addSelectedCategoryId(items?.id));
      dispatch(fetchCustomFields(items?.id));

      const route =
        Number(items?.page_Ids) === 1 && items?.name === "Cars"
          ? "/ads-menu/vin-number"
          : "/ads-menu/ads-details";
      navigate(route);

      return;
    }
  };

  useEffect(() => {
    let id =
      breadcrumlinks?.length > 0
        ? breadcrumlinks[breadcrumlinks?.length - 1]?.id
        : 0;
    dispatch(fetchCategory(id));
  }, [breadcrumlinks, dispatch]);

  if (status === "loading") {
    return (
      <div className="w-[100%] h-[600px] flex justify-center items-center">
        <Hourglass
          visible={true}
          height="80"
          width="80"
          ariaLabel="hourglass-loading"
          wrapperStyle={{}}
          wrapperClass=""
          colors={["#A2B615", "#A2B615"]}
        />
      </div>
    );
  }

  return (
    <Fragment>
      <BreadCrumbs
        linkText={t("motors")}
        className={`w-full py-4 border-b px-2 font-Montserrat`}
        separatorContent={
          <RightArrow
            className="w-4 h-4 text-secondary"
            strokeColor="#2b2d2e"
            strokeWidth="2"
          />
        }
      />
      {mainCategories?.length > 0
        ? mainCategories.map((items) => (
            <div
              key={items.id}
              onClick={() => handleCategory(items)}
              className={`w-full py-4 hover:bg-slate-100 px-2 border-b border-gray-300 cursor-pointer`}
            >
              <div className="flex justify-between items-center">
                <span className="font-semibold text-lg font-Montserrat text-secondary">
                  {`${language === "ar" ? items.name_ar : items.name}`}
                </span>
                <RightArrow
                  className="w-5 h-5 text-secondary"
                  strokeColor="#2b2d2e"
                  strokeWidth="2"
                />
              </div>
            </div>
          ))
        : "No Children Added yet!"}
    </Fragment>
  );
};

export default MenuItems;
