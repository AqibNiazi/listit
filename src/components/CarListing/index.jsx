import React, { useState, useEffect } from "react";
import { ad1 } from "@Asset";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { fetchAdsSummary } from "@store/adsDataSlice";
import { useDispatch, useSelector } from "react-redux";
import { adminBaseURL, adminEndPoints, clientBaseURL } from "@api/constants";

import {
  H2,
  Bookmark,
  List,
  Grid,
  ListView,
  GridView,
  Container,
  ContainerFluid,
  CityFilter,
  Filters,
  KilometersFilter,
  MakeFilter,
  PriceFilter,
  YearFilter,
  CarModels,
} from "@UI";
import useTranslate from "@hooks/useTranslate";
import SearchModel from "./SearchModel";
import { SelectBox } from "@UI";
import { useParams } from "react-router-dom";
import "./carlisting.css";

import {
  CarListingModelsState,
  setBodyDataForSummaryReducer,
  summaryLoadingState,
  unSetBodyDataForSummaryReducer,
} from "@store/adsDataSlice";
import {
  setSingleFilters,
  unSetFiltersValues,
} from "@store/filtersValuesSlice";
import { languageState } from "@store/translationSlice";
import { setShowData } from "../../store/adsDataSlice";
import {
  setControlIds,
  setDependentData,
  setModelControlIds,
} from "../../store/FilterControlRefresh";
import Make from "../UI/Filters/Make/Make";
import TrimFilter from "../UI/Filters/Make/Trim";
import CategoryFilter from "../UI/Filters/CategoryFilter/CategoryFilter";
import { Button, Select } from "antd";
import Loader from "../UI/Loader";
import { CityFilterDataState } from "../../store/cityFilterSlice";
// const sortData = [
//   {
//     label: "new_to_old",
//     value: "created_at",
//     dir: "desc",
//     val: "created_at",
//   },
//   {
//     label: "Oldest to Newest",
//     value: "created_at1",
//     dir: "asc",
//     val: "created_at",
//   },
//   {
//     label: "Price Highest to Lowest",
//     value: "Price",
//     dir: "desc",
//     val: "Price",
//   },
//   {
//     label: "Price Lowest to Highest",
//     value: "Price1",
//     dir: "asc",
//     val: "Price",
//   },
//   // {
//   //   label: "Kilometers Highest to Lowest",
//   //   value: "Kilometers",
//   //   dir: "desc",
//   //   val: "Kilometers",
//   // },
//   // {
//   //   label: "Kilometers Lowest to Highest",
//   //   value: "Kilometers1",
//   //   dir: "asc",
//   //   val: "Kilometers",
//   // },
// ];
const CarListing = () => {
  const { t } = useTranslate();
  const language = useSelector(languageState);
  const dispatch = useDispatch();
  const [displayText, setDisplayText] = useState(t("save_search"));
  const [bookmarkFilled, setBookmarkFilled] = useState(false);
  const [isSearchModelOpen, setIsSearchModelOpen] = useState(false);
  const [displayGrid, setDisplayGrid] = useState(true);
  const [sortBy, setSortBy] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 767);
  const [categoryFilterData, setCategoryFilterData] = useState([]);
  ///////////////////*Fetching Ads Summary State////////////////
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const adsSummaryData = useSelector((state) => state?.adsData?.adsSummary);
  const showData = useSelector((state) => state?.adsData?.showData);
  const [isShowClearFilter, setIsShowClearFilter] = useState([]);
  const metaData = adsSummaryData?.metadata;
  const Records = adsSummaryData?.records;
  const CityFilterData = useSelector(CityFilterDataState);
  const bodyDataForsummary = useSelector(
    (state) => state?.adsData?.bodyDataForSummary
  );
  const summaryLoading = useSelector(summaryLoadingState);
  const { id } = useParams();
  const [filterLoader, setFilterLoader] = useState(false);
  const [filterValuesLoader, setFilterValuesLoader] = useState(false);
  const [filterData, setFilterData] = useState([]);
  const [filterValues, setFilterValues] = useState(null);
  const CarListingModels = useSelector(CarListingModelsState);
  const isLoggedIn = useSelector((state) => state.login.isLoggedIn);
  const [sort, setSort] = useState(null);
  const sortData = [
    {
      label: t("new_to_old"),
      value: "created_at",
      dir: "desc",
      val: "created_at",
    },
    {
      label: t("old_to_new"),
      value: "created_at1",
      dir: "asc",
      val: "created_at",
    },
    {
      label: t("high_to_low"),
      value: "Price",
      dir: "desc",
      val: "Price",
    },
    {
      label: t("high_to_low"),
      value: "Price1",
      dir: "asc",
      val: "Price",
    },
    // {
    //   label: "Kilometers Highest to Lowest",
    //   value: "Kilometers",
    //   dir: "desc",
    //   val: "Kilometers",
    // },
    // {
    //   label: "Kilometers Lowest to Highest",
    //   value: "Kilometers1",
    //   dir: "asc",
    //   val: "Kilometers",
    // },
  ];

  useEffect(() => {
    dispatch(setSingleFilters({ key: "Category", value: id || "" }));
    if (id === bodyDataForsummary?.data?.Category || id === "All") {
      dispatch(
        fetchAdsSummary({
          page: page,
          limit: limit,
          sort_by: sort?.val,
          sort_direction: sort?.dir,
        })
      );
    }
  }, [bodyDataForsummary, sort]);
  useEffect(() => {
    dispatch(setShowData(Records));
  }, [Records]);

  useEffect(() => {
    dispatch(setSingleFilters({ key: "Category", value: id || "" }));
    dispatch(
      setBodyDataForSummaryReducer({ key: "Category", value: id || "" })
    );
  }, [id]);
  useEffect(() => {
    dispatch(setSingleFilters({ key: "Category", value: id || "" }));
    dispatch(
      setBodyDataForSummaryReducer({ key: "Category", value: id || "" })
    );
  }, []);

  useEffect(() => {
    GetFilterNames();
  }, []);

  const LoadMoreData = () => {
    if (metaData) {
      if (limit < metaData[0]?.totalRecords) {
        let tempLimit = limit + 20;
        setLimit(tempLimit);

        dispatch(setSingleFilters({ key: "Category", value: id || "" }));
        if (id === bodyDataForsummary?.data?.Category || id === "All") {
          dispatch(
            fetchAdsSummary({
              page: page,
              limit: tempLimit,
              sort_by: sort?.val,
              sort_direction: sort?.dir,
            })
          );
        }
      }
    }
  };

  const GetFilterNames = async () => {
    setFilterLoader(true);
    try {
      let result = await adminBaseURL.get(
        `${adminEndPoints.categoryFieldsnew}?name=${id ? (id === "All" ? "" : id) : ""
        }&type=2`
      );
      if (result.status === 200) {
        setFilterData(result?.data?.data);
        dispatch(setDependentData(result?.data?.dependant_controls));
      }
    } catch (error) {
      // DisplayAlert("", error);
    } finally {
      setFilterLoader(false);
    }
  };
  // useEffect(() => {
  //   return () => {
  //     dispatch(unSetBodyDataForSummaryReducer());
  //   };
  // }, []);
  useEffect(() => {
    GetFilterValues();
  }, [filterData]);
  async function GetFilterValues() {
    setFilterValuesLoader(true);
    let preparedbody = [];
    if (filterData?.length === 0) return;
    filterData?.forEach((items, index) => {
      preparedbody.push(items?.name);
      if (filterData?.length - 1 !== index) {
        preparedbody.push("~");
      }
    });
    try {
      // let resp = await adminBaseURL.post(adminEndPoints.gatCategory);
      if (preparedbody?.length === 0) return;
      let result = await clientBaseURL.post("/api/vehicles/get-filters", {
        filters: preparedbody.join(""),
      });
      if (result.status === 200) {
        setFilterValues(result.data?.data);
      }
      // if (resp?.status === 200) {
      //   setCategoryFilterData(resp?.data?.data);
      // }
    } catch (error) {
      // DisplayAlert("", error);
    } finally {
      setFilterValuesLoader(false);
    }
  }

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 767);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const openModel = () => {
    setIsSearchModelOpen(true);
  };
  const closeModel = () => {
    setIsSearchModelOpen(false);
  };

  const handleGridViewClick = () => {
    if (!isMobile) {
      setDisplayGrid(true);
    } else {
      setDisplayGrid(false);
    }
  };

  const handleListViewClick = () => {
    if (!isMobile) {
      setDisplayGrid(false);
    } else {
      setDisplayGrid(true);
    }
  };
  const handleDoneClick = () => {
    setDisplayText("Saved");
    setBookmarkFilled(true);
    // Perform other actions here after saving the search
  };
  const handleChange = (e) => {
    setSortBy(e.target.value);
  };

  const settings = {
    infinite: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    swipeToSlide: true,
    variableWidth: true,
    prevArrow: null, // Hide the previous arrow
    nextArrow: null,
    ltr: true,
  };

  function MakeFilters(filterItems) {
    // if (id === "Cars") {
    if (filterItems?.categoryFieldName === "Emirates") {
      console.log("helofiltersitems", filterItems.categoryFieldNameArabic);
      return (
        <CityFilter
          label={filterItems?.categoryFieldName}
          labelAr={filterItems?.categoryFieldNameArabic}
          placeholder={t("select_cities")}
          mainItem={filterItems}
          options={filterItems?.Attributes || {}}
        />
      );
    } else if (filterItems?.categoryFieldName === "Make") {
      return (
        <Make
          label={filterItems?.categoryFieldName}
          labelAr={filterItems?.categoryFieldNameArabic}
          placeholder={t("select_make")}
          mainItem={filterItems}
          options={filterItems?.Attributes || {}}
          loader={filterValuesLoader}
        />
      );
    } else if (filterItems?.categoryFieldName === "Model") {
      return (
        <MakeFilter
          label={filterItems?.categoryFieldName}
          labelAr={filterItems?.categoryFieldNameArabic}
          placeholder={t("select_model")}
          mainItem={filterItems}
          options={filterItems?.Attributes}
          loader={filterValuesLoader}
        />
      );
    } else if (filterItems?.categoryFieldName === "Trim") {
      return (
        <TrimFilter
          label={filterItems?.categoryFieldName}
          labelAr={filterItems?.categoryFieldNameArabic}
          placeholder={t("select_trim")}
          mainItem={filterItems}
          options={filterItems?.Attributes}
          loader={filterValuesLoader}
        />
      );
    }
    // } else {
    //   return (
    //     <CategoryFilter
    //       label={"Category"}
    //       labelAr={"Category"}
    //       placeholder="Select Category"
    //       options={categoryFilterData}
    //       loader={filterValuesLoader}
    //     />
    //   );
    // }
  }
  function HandleClearFilters() {
    dispatch(unSetFiltersValues());
    dispatch(unSetBodyDataForSummaryReducer());
    dispatch(
      setBodyDataForSummaryReducer({ key: "Category", value: id || "" })
    );
    dispatch(setControlIds([null, null]));
    dispatch(setModelControlIds([null, null]));
    setSort(null);
  }

  useEffect(() => {
    let filtersCopy = { ...bodyDataForsummary?.data, Category: null };
    let data = [];
    Object.values(filtersCopy)?.forEach((items) => {
      if (items) {
        data.push(items);
      }
    });
    setIsShowClearFilter([...data]);
  }, [bodyDataForsummary]);

  return (
    <>
      {isMobile ? (
        <ContainerFluid>
          <Container className="my-5">
            <img src={ad1} alt="Google Ads" className="mx-auto" />
          </Container>
          <Container className="flex items-center mb-">
            {/* {filterLoader
              ? ""
              : filterData?.length > 0 &&
                filterData?.map((items, index) => {
                  return MakeFilters(items);
                })} */}
            <Filters
              label="Filters"
              placeholder="Regional Specs"
              filterValues={filterData}
            />
            <div className="w-[380px] slickParent">
              <Slider {...settings}>
                {filterLoader
                  ? ""
                  : filterData?.length > 0 &&
                  filterData?.map((items, index) => {
                    return MakeFilters(items);
                  })}
                <PriceFilter label={t("price")} placeholder={t("select")} />
                <YearFilter label={t("year")} placeholder={t("select")} />
                <KilometersFilter
                  label={t("kilometers")}
                  placeholder={"select"}
                />
              </Slider>
            </div>
          </Container>
          <Container className="flex  justify-between items-center py-4 px-4">
            <div>
              <H2 className="text-xl font-bold">
                {t("buy_sell")} • {metaData[0]?.totalRecords || 0} {t("ads")}
              </H2>
            </div>
          </Container>
          <Container className="mb-6 ml-4">
            {isShowClearFilter?.length > 0 && (
              <button
                type="button"
                className="text-primary font-bold text-sm"
                onClick={HandleClearFilters}
              >
                {t("clear_filters")}
              </button>
            )}
          </Container>
          <Container className="mb-6">
            <CarModels carModels={Object.entries(CarListingModels || {})} />
          </Container>
          <Container className="mb-5">
            <ListView adsData={Records} />
            <div className="flex items-center justify-center mb-12">
              {limit < metaData[0]?.totalRecords && (
                <Button onClick={LoadMoreData}>
                  {summaryLoading === "loading" ? "loading..." : "Load More"}
                </Button>
              )}
            </div>
          </Container>

          {isSearchModelOpen && (
            <SearchModel
              closeModel={closeModel}
              handleDoneClick={handleDoneClick}
            />
          )}
        </ContainerFluid>
      ) : (
        <ContainerFluid>
          <Container className="my-6">
            <img src={ad1} alt="Google Ads" className="mx-auto" />
          </Container>
          <Container className="flex border border-black justify-between rounded-lg mb-6 sticky top-0">
            {filterLoader
              ? ""
              : filterData?.length > 0 &&
              filterData?.map((items, index) => {
                return MakeFilters(items);
              })}

            <PriceFilter label={t("price")} placeholder={t("select")} />
            <YearFilter label={t("year")} placeholder={t("select")} />
            <KilometersFilter
              label={t("kilometers")}
              placeholder={t("select")}
            />
            <Filters
              label="Filters"
              placeholder="Regional Specs"
              filterValues={filterData}
            />
          </Container>
          <Container className="flex  justify-between items-center py-4">
            <div>
              <H2 className="text-lg font-bold">
                {t("buy_sell")}{" "}
                {language === "en"
                  ? CityFilterData?.cityEn
                  : CityFilterData?.cityAr}
                , {t("countryuae")} •{" "}
                <span className="text-rgbgray font-normal">
                  {metaData[0]?.totalRecords || 0} {t("ads")}
                </span>
              </H2>
            </div>
            <div className="flex items-center">
              {(isShowClearFilter?.length > 0 || sort) && (
                <button
                  className="text-primary font-bold text-sm"
                  onClick={HandleClearFilters}
                >
                  {t("clear_filters")}
                </button>
              )}
              <div className="relative">
                <Select
                  className="w-[160px] rounded-[12px] ml-[8px] mr-[8px]"
                  placeholder={t("sort_by")}
                  options={sortData}
                  onChange={(e, v) => setSort(v)}
                  value={sort?.value}
                ></Select>
              </div>
              <div className={`flex ${language == "en" ? "mr-2" : "ml-2"}`}>
                <List
                  className="h-8 w-8 cursor-pointer mx-2"
                  onClick={handleListViewClick}
                  isSelected={!displayGrid}
                />
                <Grid
                  className="h-8 w-8 cursor-pointer"
                  onClick={handleGridViewClick}
                  isSelected={displayGrid}
                />
              </div>

              {isLoggedIn && (
                <button
                  className={`flex items-center border border-gray-300 px-2 py-[4px] rounded-md ${isShowClearFilter?.length > 0 ? "" : "bg-gray-100"
                    }`}
                  onClick={openModel}
                  disabled={isShowClearFilter?.length > 0 ? false : true}
                >
                  <Bookmark
                    className={`${language === "en" ? "mr-2" : "ml-2"
                      }  text-primary`}
                    filled={bookmarkFilled}
                  />
                  {displayText}
                </button>
              )}
            </div>
          </Container>
          <Container className="mb-6">
            <CarModels carModels={Object.entries(CarListingModels || {})} />
          </Container>
          <Container>
            {displayGrid ? (
              <GridView
                adsData={Records}
                loading={summaryLoading}
                metaData={metaData}
                page={page}
                setPage={setPage}
              />
            ) : (
              <ListView
                adsData={Records}
                isSelected={!displayGrid}
                loading={summaryLoading}
              />
            )}
            <div className="flex items-center justify-center">
              {limit < metaData[0]?.totalRecords && (
                <Button onClick={LoadMoreData}>
                  {summaryLoading === "loading" ? "loading..." : "Load More"}
                </Button>
              )}
            </div>
          </Container>

          {isSearchModelOpen && (
            <SearchModel
              closeModel={closeModel}
              handleDoneClick={handleDoneClick}
            />
          )}
        </ContainerFluid>
      )}
    </>
  );
};

export default CarListing;
