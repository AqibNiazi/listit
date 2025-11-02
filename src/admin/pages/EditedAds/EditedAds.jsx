import React, { useEffect } from "react";
import AdsHeader from "../../components/AllAdvertismentsComponents/adsHeader/AdsHeader";
import { useDispatch, useSelector } from "react-redux";
import { GetSelectedAdState } from "../../store/slices/AdsSlice/selectedAdCategorySlice";
import {
  FetchAllAds,
  GetAdsLoadingState,
  GetAdsState,
} from "../../store/slices/AdsSlice/displayAdsSlice";
import { useParams } from "react-router-dom";
import SingleAd from "../../components/AllAdvertismentsComponents/singleAd/SingleAd";
import { Loader } from "../../../components/UI";
// import "./reported.css";

const EditedAds = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const selectedAdState = useSelector(GetSelectedAdState);
  const AdState = useSelector(GetAdsState);
  const AdStateLoader = useSelector(GetAdsLoadingState);
  useEffect(() => {
    if (true) {
      dispatch(FetchAllAds("edited"));
    }
  }, []);

  return (
    <>
      <div className="allAdsWrapperReport">
        <div className="adsHeaderMain">
          <div className="rightContainerhead">
            <h1>Edited Advertisements</h1>
          </div>
        </div>
        <div className="allAdsMainReport">
          {AdStateLoader ? (
            <div
              style={{
                display: "flex",
                height: "60vh",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Loader width={50} height={50} />
            </div>
          ) : AdState?.data?.length > 0 ? (
            AdState?.data?.map((items, index) => (
              <div key={index}>
                <SingleAd adsData={items} />
              </div>
            ))
          ) : (
            <div className="flex justify-center items-center h-[60vh]">
              <h1 className="text-gray-400 text-lg">No Data</h1>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default EditedAds;
