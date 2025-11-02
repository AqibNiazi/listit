import React, { useState, useEffect } from "react";
import {
  ContainerFluid,
  Container,
  GridCard,
  Share,
  ShareModel,
  Loader,
} from "@UI";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";
import { FontAwesomeIcon, faAngleLeft, Avatar, homeScreen, ad2 } from "@Asset";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserSpecificAds } from "@store/userSpecificAdsSlice";
import { fetchSingleRecord, TimeAgo } from "@helper";
import { useNavigate } from "react-router-dom";
const UserAds = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleGoBack = () => {
    navigate(-1);
  };
  const { t } = useTranslate();
  const language = useSelector(languageState);
  const [isShareModelOpen, setIsShareModelOpen] = useState(false);
  const userData = useSelector((state) => state?.userSpecificAds?.userInfo);
  const status = useSelector((state) => state?.userSpecificAds?.status);
  const userAdsData = useSelector(
    (state) => state?.userSpecificAds?.userAdsList
  );
  const openShareModelFunc = () => {
    setIsShareModelOpen(true);
  };
  const closeShareModelFunc = () => {
    setIsShareModelOpen(false);
  };
  useEffect(() => {
    dispatch(fetchUserSpecificAds(userData?.ID));
  }, [dispatch, userData?.ID]);
  return (
    <ContainerFluid>
      <Container className="border-b border-secondary mb-6">
        <div className="flex justify-between mt-6">
          <button
            className="flex items-center text-base font-medium justify-center px-4 py-1 border border-gray-400 hover:border-primary ml-2 rounded-md text-secondary hover:text-primary font-Montserrat"
            onClick={handleGoBack}
            type="button"
          >
            <FontAwesomeIcon
              icon={faAngleLeft}
              className="text-inherit w-4 h-4 order-2"
            />
            <span className="text-inherit ml-1 font-Montserrat order-1">
              {t("back")}
            </span>
          </button>
          <button
            className="flex items-center text-base font-medium  justify-center px-4 py-1 border border-gray-400 hover:border-primary mr-2 rounded-md text-secondary hover:text-primary font-Montserrat order-[-1]"
            type="button"
            onClick={openShareModelFunc}
          >
            <Share className="text-inherit font-medium w-4 h-4" />
            <span
              className={`text-inherit ${
                language === "en" ? "ml-2" : "mr-2"
              }  font-Montserrat`}
            >
              {t("share")}
            </span>
          </button>
        </div>
        <div className="flex justify-center md:justify-start">
          <div className={` flex justify-center items-center my-8 md:ml-2`}>
            <img
              className={`w-20 rounded-full object-center ${
                language === "en" ? "mr-2" : "ml-2"
              } `}
              src={
                userData?.ProfilePicture?.length > 0
                  ? userData?.ProfilePicture
                  : Avatar
              }
              alt="user"
            />
            <div className="w-full">
              <p className="text-secondary text-lg font-semibold font-Montserrat">
                {userData?.Name}
              </p>
              <p className="text-tertiary text-sm font-normal font-Montserrat">
                {t("seller")}
              </p>
              <p className="text-tertiary text-sm font-normal font-Montserrat">
                {t("joined")}
                {TimeAgo(language, userData?.RegisteredAt)}
              </p>
            </div>
          </div>
        </div>
        {isShareModelOpen && <ShareModel closeModel={closeShareModelFunc} />}
      </Container>
      <Container className="mb-6">
        <div className="flex justify-between">
          <div
            className={`w-full lg:w-9/12 ${
              language === "en" ? "lg:mr-5" : "lg:ml-5"
            }  `}
          >
            {status === "loading" && (
              <div className="flex flex-col justify-center items-center h-[50vh]">
                <Loader />
              </div>
            )}
            {userAdsData?.data?.length === 0 && (
              <div className="flex flex-col justify-center items-center mt-4">
                <div className="mb-4">
                  <img
                    src={homeScreen}
                    alt="no ads"
                    className="w-full h-full max-w-md"
                  />
                </div>

                <p className="font-Montserrat text-secondary font-semibold text-2xl mb-4">
                  {t("no_ads_yet")}
                </p>
              </div>
            )}

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5 justify-items-center  mb-6">
              {userAdsData?.data?.map((ads) => (
                <GridCard
                  key={ads._id}
                  id={ads._id}
                  steeringSide={fetchSingleRecord(ads?.data, "steering side")}
                  title={fetchSingleRecord(ads?.data, "title")}
                  pictures={fetchSingleRecord(ads?.data, "add pictures")}
                  year={fetchSingleRecord(ads?.data, "year")}
                  location={fetchSingleRecord(ads?.data, "add location")}
                  kilometers={fetchSingleRecord(ads?.data, "kilometers")}
                  price={fetchSingleRecord(ads?.data, "price")}
                  regionalSpec={fetchSingleRecord(ads?.data, "regional spec")}
                  link={fetchSingleRecord(ads?.data, "ad_link")}
                  time={TimeAgo(language, ads.created_at)}
                />
              ))}
            </div>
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
  );
};

export default UserAds;
