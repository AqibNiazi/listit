import React, { useState, useEffect } from "react";
import { ad2 } from "@Asset";
import { ListCard } from "@UI";
import ReactPaginate from "react-paginate";
import { fetchSingleRecord, TimeAgo } from "@helper";
import { Loader } from "@UI";
import { useSelector } from "react-redux";
import { languageState } from "@store/translationSlice";
import { emptyfavourite, noresults } from "@Asset";
import useTranslate from "@hooks/useTranslate";
const ListView = ({ adsData, loading, isFav }) => {
  const { t } = useTranslate();
  const [currentItems, setCurrentItems] = useState([]);
  const language = useSelector(languageState);
  const [pageCount, setPageCount] = useState(0);
  const [itemOffset, setItemOffset] = useState(0);
  let itemsPerPage = 24;
  const disablePrevious = itemOffset === 0;
  const disableNext = itemOffset >= adsData?.length - itemsPerPage;
  useEffect(() => {
    const endOffset = itemOffset + itemsPerPage;
    setCurrentItems(adsData?.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(adsData?.length / itemsPerPage));
  }, [itemOffset, itemsPerPage, adsData]);

  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % adsData?.length;
    setItemOffset(newOffset);
  };

  // if (loading === "loading") {
  //   return (
  //     <div className="flex justify-center items-center h-[50vh]">
  //       <Loader width={"60"} height={"60"} />
  //     </div>
  //   );
  // }

  return (
    <div className="flex flex-col md:flex-row justify-between">
      <div
        className={`w-full xl:w-9/12 ${
          language === "en" ? "md:pr-5" : "md:pl-5"
        } h-full`}
      >
        {isFav && adsData?.length === 0 && (
          <div className="flex flex-col justify-center items-center mt-4 md:h-[35rem] mx-4 md:mx-0">
            <div className="mb-6 max-w-xs md:max-w-lg">
              <img
                src={emptyfavourite}
                alt="no favourite ads"
                className="w-full h-full"
              />
            </div>
            <h2 className="font-bold text-center  font-Montserrat text-secondary text-lg md:text-xl mb-2">
              {t("you_have_no_favorite_ads_yet")}
            </h2>
            <p className="font-Montserrat font-normal text-secondary text-center text-lg mb-4">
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
        {adsData?.length > 0 &&
          adsData?.map((ads) => {
            return (
              <ListCard
                key={ads._id}
                id={ads._id}
                createdBy={ads?.created_by[0]}
                makeModel={fetchSingleRecord(ads?.data, "make")}
                trim={fetchSingleRecord(ads?.data, "trim")}
                steeringSide={fetchSingleRecord(ads?.data, "steering side")}
                title={fetchSingleRecord(ads?.data, "title")}
                pictures={fetchSingleRecord(ads?.data, "add pictures")}
                year={fetchSingleRecord(ads?.data, "year")}
                location={fetchSingleRecord(ads?.data, "add location")}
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
            );
          })}

        <div className="w-full flex justify-center mt-4">
          {/* <ReactPaginate
            breakLabel="..."
            nextLabel=" > "
            onPageChange={handlePageClick}
            pageRangeDisplayed={5}
            pageCount={pageCount}
            previousLabel=" < "
            renderOnZeroPageCount={null}
            containerClassName="pagination"
            pageLinkClassName="page-num"
            previousClassName={`page-num ${disablePrevious ? "disabled" : ""}`}
            disabledClassName="disabled"
            activeClassName="active"
            nextClassName={`next ${disableNext ? "disabled" : ""}`}
          /> */}
        </div>
      </div>
      <div className="w-full h-full lg:w-3/12 hidden lg:flex lg:justify-center  mt-4 md:mt-0">
        <img src={ad2} alt="Google Ads" className="w-full max-w-xs" />
      </div>
    </div>
  );
};

export default ListView;
