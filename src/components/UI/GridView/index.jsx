import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ReactPaginate from "react-paginate";
import GridCard from "../Cards/Grid";
import { ad2 } from "@Asset";
import { useDispatch, useSelector } from "react-redux";
import { fetchSingleRecord, TimeAgo } from "@helper";
import { Loader, Button } from "@UI";
import { languageState } from "@store/translationSlice";
import { emptyfavourite, noresults } from "@Asset";
import useTranslate from "@hooks/useTranslate";
import { appendShowData, fetchAdsSummary } from "@store/adsDataSlice";
const GridView = ({ adsData, loading, isFav, metaData, page, setPage }) => {
  console.log("Ads Data", adsData);
  const { t } = useTranslate();
  const dispatch = useDispatch();
  const language = useSelector(languageState);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [currentItems, setCurrentItems] = useState([]);
  const [pageCount, setPageCount] = useState(0);
  const [itemOffset, setItemOffset] = useState(0);
  let itemsPerPage = 24;
  const disablePrevious = itemOffset === 0;
  const disableNext = itemOffset >= adsData?.length - itemsPerPage;
  const limit = metaData?.[0]?.limit;

  useEffect(() => {
    const dataLength = adsData?.length || 0;
    const endOffset = itemOffset + itemsPerPage;
    setCurrentItems(adsData?.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(dataLength / itemsPerPage));
  }, [itemOffset, itemsPerPage, adsData]);

  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % adsData?.length;
    setItemOffset(newOffset);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const LoadMoreData = () => {
    setPage(page + 1);
    dispatch(fetchAdsSummary({ page: page + 1, limit: limit }));
    dispatch(appendShowData(adsData));
  };

  const settings = {
    infinite: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    swipeToSlide: true,
    variableWidth: true,
  };

  // if (loading === "loading") {
  //   return (
  //     <div className="flex justify-center items-center h-[50vh]">
  //       <Loader width={"60"} height={"60"} />
  //     </div>
  //   );
  // }
  return (
    <>
      {isMobile ? (
        <div className="flex justify-between">
          <div className="w-full mx-auto">
            <Slider {...settings}>
              {adsData?.map((ads) => (
                <GridCard
                  key={ads._id}
                  id={ads._id}
                  makeModel={fetchSingleRecord(ads?.data, "make")}
                  trim={fetchSingleRecord(ads?.data, "trim")}
                  steeringSide={fetchSingleRecord(ads?.data, "steering side")}
                  title={fetchSingleRecord(ads?.data, "title")}
                  pictures={fetchSingleRecord(ads?.data, "add pictures")}
                  year={fetchSingleRecord(ads?.data, "year")}
                  location={fetchSingleRecord(ads?.data, "Add Location")}
                  kilometers={
                    fetchSingleRecord(ads?.data, "kilometers") ||
                    fetchSingleRecord(ads?.data, "milage")
                  }
                  price={fetchSingleRecord(ads?.data, "price")}
                  regionalSpec={fetchSingleRecord(ads?.data, "regional spec")}
                  link={fetchSingleRecord(ads?.data, "ad_link")}
                  time={TimeAgo(language, ads.created_at)}
                  isFav={isFav}
                />
              ))}
            </Slider>
          </div>

          <div className="w-full lg:w-3/12 hidden lg:flex lg:justify-center lg:items-center mt-4 md:mt-0">
            <img src={ad2} alt="Google Ads" className="w-full max-w-xs" />
          </div>
        </div>
      ) : (
        <div className="flex lg:justify-between">
          <div
            className={`w-full lg:w-9/12 h-full ${
              language === "en" ? "lg:mr-3" : "lg:ml-3"
            }  mx-auto`}
          >
            {isFav && adsData?.length === 0 && (
              <div className=" flex flex-col justify-center items-center mt-4 h-[35rem]">
                <div className="border border-black mb-6 max-w-lg">
                  <img
                    src={emptyfavourite}
                    alt="no favourite ads"
                    className="w-full h-full"
                  />
                </div>
                <h2 className="font-bold  font-Montserrat text-secondary text-xl">
                  {t("you_have_no_favorite_ads_yet")}
                </h2>
                <p className="font-Montserrat font-normal text-secondary text-lg mb-4">
                  {t("save_favourite")}
                </p>
              </div>
            )}

            {!isFav && adsData?.length === 0 && (
              <div className="flex flex-col justify-center items-center mt-4 h-[35rem]">
                <div className="mb-6 max-w-sm h-96">
                  <img
                    src={noresults}
                    alt="no favourite ads"
                    className="w-full h-full"
                  />
                </div>
                <p className="font-Montserrat text-secondary font-semibold text-lg mb-4">
                  {t("no_results_found")}
                </p>
              </div>
            )}
            <div className=" grid md:grid-cols-2 md:gap-y-5 lg:grid-cols-3 lg:gap-5 place-content-center">
              {adsData?.map((ads) => (
                <GridCard
                  key={ads._id}
                  id={ads._id}
                  makeModel={fetchSingleRecord(ads?.data, "make")}
                  trim={fetchSingleRecord(ads?.data, "trim")}
                  steeringSide={fetchSingleRecord(ads?.data, "steering side")}
                  title={fetchSingleRecord(ads?.data, "title")}
                  pictures={fetchSingleRecord(ads?.data, "add pictures")}
                  year={fetchSingleRecord(ads?.data, "year")}
                  location={fetchSingleRecord(ads?.data, "Add Location")}
                  kilometers={
                    fetchSingleRecord(ads?.data, "kilometers") ||
                    fetchSingleRecord(ads?.data, "milage")
                  }
                  price={fetchSingleRecord(ads?.data, "price")}
                  regionalSpec={fetchSingleRecord(ads?.data, "regional spec")}
                  time={TimeAgo(language, ads.created_at)}
                  link={fetchSingleRecord(ads?.data, "ad_link")}
                  isFav={isFav}
                />
              ))}
            </div>
            {/* <div className="flex justify-center mt-5">
              <Button
                className="bg-primary text-white px-4 py-2 font-medium max-w-max rounded-md"
                onClick={LoadMoreData}
              >
                Load More
              </Button>
            </div> */}
            <div className="w-full flex justify-center mt-4">
              {/* <ReactPaginate
                breakLabel="..."
                nextLabel=" > "
                onPageChange={handlePageClick}
                // Set pageRangeDisplayed to 2 for break points after every 2 pages
                pageRangeDisplayed={2}
                pageCount={pageCount}
                previousLabel=" < "
                renderOnZeroPageCount={null}
                containerClassName="pagination"
                pageLinkClassName="page-num"
                previousClassName={`page-num ${
                  disablePrevious ? "disabled" : ""
                }`}
                disabledClassName="disabled"
                activeClassName="active"
                nextClassName={`next ${disableNext ? "disabled" : ""}`}
              /> */}
            </div>
          </div>

          <div className=" w-full h-full lg:w-3/12 hidden lg:flex lg:justify-center  mt-4 md:mt-0">
            <img
              src={ad2}
              alt="Google Ads"
              className="w-full h-full max-w-xs"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default GridView;
