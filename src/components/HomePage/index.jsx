import React, { Fragment, useEffect, useState } from "react";
import {
  ad1,
  ad2,
  homeScreen,
  FontAwesomeIcon,
  faCar,
  faMotorcycle,
  faTruck,
} from "@Asset";
import { fetchCategory } from "@store/categorySlice";
import {
  RightArrow,
  ContainerFluid,
  Container,
  GridCard,
  HeaderHelmet,
} from "@UI";
import Carousel from "./Carousel";
import ListItems from "./ListItems";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchSingleRecord, TimeAgo } from "@helper";
import { unSetFiltersValues } from "@store/filtersValuesSlice";

import {
  fetchAdsData,
  setBodyDataForSummaryReducer,
} from "@store/adsDataSlice";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import moment from "moment";
import "moment/locale/ar";
import useTranslate from "@hooks/useTranslate"; //(import hook)
import { languageState } from "@store/translationSlice";
import {
  bodyDataForSummaryState,
  unSetBodyDataForSummaryReducer,
} from "@store/adsDataSlice";
import { setControlIds, setModelControlIds } from "@store/FilterControlRefresh";
import { CityFilterDataState } from "@store/cityFilterSlice";

const HomePage = () => {
  const { t } = useTranslate();
  const language = useSelector(languageState);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 990);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [categoriesName, setCategoriesName] = useState([]);
  const [categoriesData, setCategoriesData] = useState([]);
  const adsData = useSelector((state) => state?.adsData?.adsDataList);
  const mainCategories = useSelector((state) => state?.category?.categoryData);
  const bodyDataForSummary = useSelector(bodyDataForSummaryState);
  const CityFilterData = useSelector(CityFilterDataState);

  useEffect(() => {
    if (CityFilterData) {
      dispatch(fetchAdsData({ query: CityFilterData?.cityEn }));
    } else {
      dispatch(fetchAdsData());
    }
  }, [dispatch]);
  useEffect(() => {
    dispatch(fetchCategory(0));
  }, []);
  const adsCount = adsData?.categories?.map((category) => ({
    label: category?._id,
    value: category?.count?.toLocaleString(), // Assuming you want the count to be formatted with commas
  }));
  const formattedData = mainCategories?.map((category) => {
    const matchingCategory = adsCount?.find(
      (item) => item?.label === category?.name
    );
    return {
      label: language === "en" ? category?.name : category?.name_ar,
      value: matchingCategory ? Number(matchingCategory?.value) : 0,
    };
  });
  function getName(item2) {
    let catNameParts = item2?.split("|");
    return language === "ar" ? catNameParts[1] : catNameParts[0];
  }

  // Function to render appropriate icon based on label
  function renderIcon(label) {
    switch (label) {
      case "Cars":
        return (
          <FontAwesomeIcon
            icon={faCar}
            className="w-10 h-10 pt-3 text-primary pb-2"
          />
        );
      case "Motorcycles":
        return (
          <FontAwesomeIcon
            icon={faMotorcycle}
            className="w-10 h-10 pt-3 text-primary pb-2"
          />
        );
      case "Heavy Vehicles":
        return (
          <FontAwesomeIcon
            icon={faTruck}
            className="w-10 h-10 pt-3 text-primary pb-2"
          />
        );
      default:
        return null;
    }
  }
  // const reversedData = formattedData?.reverse(); // no need
  const reversedData = formattedData;
  useEffect(() => {
    if (adsData?.categories_data) {
      const categoryKeys = Object.keys(adsData?.categories_data);
      const categoryValues = Object.values(adsData?.categories_data);

      setCategoriesName(categoryKeys);
      setCategoriesData(categoryValues);
    }
  }, [adsData]);
  useEffect(() => {
    console.log("useffect", categoriesName);
  }, [categoriesName]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 990);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const handleListing = (category) => {
    if (category) {
      category = category?.split("|")[0];
      let city = bodyDataForSummary?.data?.Emirates;
      navigate(`/car-listing/${category}`);
      dispatch(unSetFiltersValues());
      dispatch(unSetBodyDataForSummaryReducer());

      dispatch(setControlIds([null, null]));
      dispatch(setModelControlIds([null, null]));
      dispatch(
        setBodyDataForSummaryReducer({ key: "Category", value: category })
      );
      dispatch(setBodyDataForSummaryReducer({ key: "Emirates", value: city }));
    } else {
      navigate(`/car-listing`);
    }
  };

  const settings = {
    infinite: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    swipeToSlide: true,
    variableWidth: true,
  };

  return (
    <Fragment>
      {isMobile ? (
        <ContainerFluid>
          <HeaderHelmet>
            <meta
              name="title"
              content="Discover Your Ideal Car Effortlessly on Listit.ae"
            />
            <meta
              name="description"
              content="Embark on a journey to find your perfect car with Listit.ae. Our user-friendly platform simplifies your search, connecting you with a wide selection of vehicles to suit your style and needs. Start your effortless car discovery today!"
            />
            <meta
              name="keywords"
              content="Cars deals in UAE, used cars for sale in uae, new cars for sale in UAE, latest cars in uae, trucks for sale in UAE, boats for sale in uae, bikes for sale in uae"
            />
            <title>
              Lisit.AE - Explore Top Cars and Motors Deals on Listit.ae
            </title>
          </HeaderHelmet>
          <Carousel className="mb-4" />

          <Container className="mb-6">
            <div className="flex justify-between">
              {formattedData?.map((items) => (
                <div
                  key={items.label}
                  className="flex flex-col items-center justify-center hover:shadow-[rgba(17,_17,_26,_0.1)_0px_0px_16px] shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px] rounded-lg w-full md:w-40 py-2 md:py-4 mx-2 px-4"
                  onClick={() => handleListing(items?.label)}
                >
                  {renderIcon(items.label)}
                  <span className="font-normal text-sm text-center">
                    {items?.label}
                  </span>
                  <span className="font-normal text-sm text-center">
                    ({items?.value})
                  </span>
                </div>
              ))}
            </div>
          </Container>
          <Container className="mb-6 bg-lightPrimary rounded-md">
            <img src={ad1} alt="Google Ads" className="mx-auto " />
          </Container>

          <Container className="mb-6">
            <div className="flex justify-between">
              <div className="w-full lg:w-9/12 lg:mr-4 mx-auto">
                {categoriesName?.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-6">
                      <h1 className="font-bold text-lg pl-3">
                        {t("popular_in")} {getName(item)}
                      </h1>
                      <button
                        className="flex items-center font-semibold text-primary text-base pr-3"
                        type="button"
                        onClick={() => handleListing(categoriesName[index])}
                      >
                        {t("view_all")}

                        <span className="pl-[2px]">
                          <RightArrow
                            className="w-4 h-4"
                            strokeColor="#A2B615"
                            strokeWidth="3"
                          />
                        </span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-5 place-content-center mb-4 ml-2 border-spacing-2">
                      <Slider {...settings}>
                        {categoriesData[index]?.map((ads) => (
                          <GridCard
                            key={ads._id}
                            id={ads._id}
                            steeringSide={fetchSingleRecord(
                              ads?.data,
                              "steering side"
                            )}
                            title={fetchSingleRecord(ads?.data, "title")}
                            pictures={fetchSingleRecord(
                              ads?.data,
                              "add pictures"
                            )}
                            year={fetchSingleRecord(ads?.data, "year")}
                            location={fetchSingleRecord(
                              ads?.data,
                              "add location"
                            )}
                            kilometers={
                              fetchSingleRecord(ads?.data, "kilometers") ||
                              fetchSingleRecord(ads?.data, "milage")
                            }
                            price={fetchSingleRecord(ads?.data, "price")}
                            regionalSpec={fetchSingleRecord(
                              ads?.data,
                              "regional spec"
                            )}
                            link={fetchSingleRecord(ads?.data, "ad_link")}
                            time={moment(ads.created_at).fromNow()}
                          />
                        ))}
                      </Slider>
                    </div>
                  </div>
                ))}
              </div>
              <div className="w-full lg:w-3/12 hidden lg:flex lg:justify-center lg:items-center mt-4 md:mt-0">
                <img src={ad2} alt="Google Ads" className="w-full max-w-xs" />
              </div>
            </div>
          </Container>
        </ContainerFluid>
      ) : (
        <ContainerFluid>
          <HeaderHelmet>
            <meta
              name="title"
              content="Discover Your Ideal Car Effortlessly on Listit.ae"
            />
            <meta
              name="description"
              content="Embark on a journey to find your perfect car with Listit.ae. Our user-friendly platform simplifies your search, connecting you with a wide selection of vehicles to suit your style and needs. Start your effortless car discovery today!"
            />
            <meta
              name="keywords"
              content="Cars deals in UAE, used cars for sale in uae, new cars for sale in UAE, latest cars in uae, trucks for sale in UAE, boats for sale in uae, bikes for sale in uae"
            />
            <title>
              Lisit.AE - Explore Top Cars and Motors Deals on Listit.ae
            </title>
          </HeaderHelmet>
          <Carousel items={reversedData} />
          <Container className="flex justify-around border border-opacity-15 shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px] rounded-lg mb-6 py-4">
            <ListItems items={reversedData} />
          </Container>
          <Container className="mb-6">
            <img src={ad1} alt="Google Ads" className="mx-auto" />
          </Container>
          <Container className="mb-6">
            <div className="flex justify-between">
              <div
                className={`w-full lg:w-9/12 ${
                  language === "en" ? "lg:mr-5" : "lg:ml-5"
                } `}
              >
                {categoriesData?.length === 0 && (
                  <div className="flex flex-col justify-center items-center mt-4">
                    <div className="mb-4">
                      <img
                        src={homeScreen}
                        alt="no ads"
                        className="w-full h-full max-w-md"
                      />
                    </div>

                    <p className="text-secondary font-semibold text-2xl mb-4">
                      {t("no_ads_yet")}
                    </p>
                  </div>
                )}

                {categoriesName?.map((item, index) => (
                  <>
                    <div key={index} className="flex justify-between mb-4">
                      <h1 className="font-bold text-lg">
                        {t("popular_in")} {getName(item)}
                        {/* {catNameParts = ((categoriesName[index]?.split("|")))}
                        {language === "ar" ? catNameParts[1] : catNameParts[0]} */}
                      </h1>
                      <button
                        className="flex items-center font-semibold text-primary text-base"
                        type="button"
                        onClick={() => handleListing(categoriesName[index])}
                      >
                        {t("view_all")}
                        <span className="pl-[2px]">
                          <RightArrow
                            className="w-4 h-4"
                            strokeColor="#A2B615"
                            strokeWidth="3"
                          />
                        </span>
                      </button>
                    </div>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5  mb-6">
                      {categoriesData[index]?.map((ads) => (
                        <GridCard
                          key={ads._id}
                          id={ads._id}
                          steeringSide={fetchSingleRecord(
                            ads?.data,
                            "steering side"
                          )}
                          title={fetchSingleRecord(ads?.data, "title")}
                          pictures={fetchSingleRecord(
                            ads?.data,
                            "add pictures"
                          )}
                          year={fetchSingleRecord(ads?.data, "year")}
                          location={fetchSingleRecord(
                            ads?.data,
                            "add location"
                          )}
                          kilometers={
                            fetchSingleRecord(ads?.data, "kilometers") ||
                            fetchSingleRecord(ads?.data, "milage")
                          }
                          price={fetchSingleRecord(ads?.data, "price")}
                          regionalSpec={fetchSingleRecord(
                            ads?.data,
                            "regional spec"
                          )}
                          link={fetchSingleRecord(ads?.data, "ad_link")}
                          time={TimeAgo(language, ads.created_at)}
                        />
                      ))}
                    </div>
                  </>
                ))}
              </div>
              <div className="w-full h-full lg:w-3/12 hidden lg:flex lg:justify-center  mt-4 md:mt-0">
                <img
                  src={ad2}
                  alt="Google Ads"
                  className="w-full h-full max-w-xs"
                />
              </div>
            </div>
          </Container>
        </ContainerFluid>
      )}
    </Fragment>
  );
};

export default HomePage;
