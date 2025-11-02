import React, { useEffect } from "react";
import AdsHeader from "./userComponents/adsHeader/AdsHeader";
import AdsCategories from "../../components/AllAdvertismentsComponents/adsCategories/AdsCategories";
import SingleAd from "../../components/AllAdvertismentsComponents/singleAd/SingleAd";
import "./userAds.css";
import { useDispatch, useSelector } from "react-redux";
import {
  GetSelectedAdState,
  setSelectedAd,
} from "../../store/slices/AdsSlice/selectedAdCategorySlice";
import {
  FetchAllAds,
  GetAdsLoadingState,
  GetAdsState,
} from "../../store/slices/AdsSlice/displayAdsSlice";
import { Loader } from "../../../components/UI";
import { useParams } from "react-router-dom";
import { GetSelectedUserAdState } from "../../store/slices/userAdsSlice/selectedUserAdSlice";
import {
  FetchAllUserAds,
  GetUserAdsLoadingState,
  GetUserAdsState,
} from "../../store/slices/userAdsSlice/displayUserAdsSlice";

const UserAdsMain = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const selectedAdState = useSelector(GetSelectedUserAdState);
  const AdState = useSelector(GetUserAdsState);
  const AdStateLoader = useSelector(GetUserAdsLoadingState);
  useEffect(() => {
    GetSelectedAds();
  }, [selectedAdState, id]);

  const GetSelectedAds = () => {
    if (!id) return;
    dispatch(FetchAllUserAds({ categoryName: selectedAdState, id }));
  };

  return (
    <div className="allUserAdsWrapper">
      <AdsHeader
        userProfileData={
          AdState?.data?.length > 0 ? AdState?.data[0]?.created_by : []
        }
      />
      <AdsCategories counts={AdState?.counts} />
      <div className="allUserAdsMain">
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
  );
};

export default UserAdsMain;
