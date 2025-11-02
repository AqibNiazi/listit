import React, { useState, useEffect } from "react";

import {
  ContainerFluid,
  Container,
  ListView,
  GridView,
  H1,
  List,
  Grid,
  HeaderHelmet,
  SearchInput,
} from "@UI";

import { useDispatch, useSelector } from "react-redux";
import { fetchFavouriteAds } from "@store/favouriteAdsSlice";
import ProfileHeader from "../Settings/UI/ProfileHeader";
import useTranslate from "@hooks/useTranslate";

const Favourites = () => {
  const { t } = useTranslate();
  const dispatch = useDispatch();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 767);
  const [displayGrid, setDisplayGrid] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const favouriteAds = useSelector(
    (state) => state?.favouriteAds?.favouriteAdsList
  );

  useEffect(() => {
    dispatch(fetchFavouriteAds());
  }, [dispatch]);
  const handleGridViewClick = () => {
    setDisplayGrid(true);
  };

  const handleListViewClick = () => {
    setDisplayGrid(false);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 767);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {isMobile ? (
        <ContainerFluid className="my-4">
          <HeaderHelmet>
            <meta name="title" content="" />
            <meta name="description" content="" />
            <meta name="keywords" content="" />
            <title>Lisit | My Favorites</title>
          </HeaderHelmet>
          <Container>
            <ProfileHeader
              heading={t("favorites")}
              detail={t("homepage_favorites")}
            />
            <div className="flex flex-col md:flex-row  md:items-center mb-4 mx-4 md:mx-0">
              <div className="flex flex-col sm:flex-row justify-between items-center border-[#C4C4C4] rounded">
                <SearchInput placeholder={t("find_your_favorited_ads")} />
              </div>
            </div>
            <div className="mb-6">
              <ListView
                adsData={favouriteAds}
                isSelected={!displayGrid}
                isFav={true}
              />
            </div>
          </Container>
        </ContainerFluid>
      ) : (
        <ContainerFluid className="my-4">
          <ProfileHeader
            heading={t("favorites")}
            detail={t("homepage_favorites")}
          />
          <HeaderHelmet>
            <meta name="title" content="" />
            <meta name="description" content="" />
            <meta name="keywords" content="" />
            <title>Lisit My Favorites</title>
          </HeaderHelmet>
          <Container>
            <div className="flex flex-col md:flex-row  md:items-center mb-4">
              <div className="flex flex-col sm:flex-row justify-between items-center  border border-[#C4C4C4] rounded">
                <SearchInput
                  placeholder={t("find_your_favorited_ads")}
                  value={searchTerm}
                />
              </div>
              <div className="flex items-center">
                <List
                  className="h-10 w-10 cursor-pointer md:mx-2 my-2 md:my-0 "
                  onClick={handleListViewClick}
                  isSelected={!displayGrid}
                />
                <Grid
                  className="h-10 w-10 cursor-pointer "
                  onClick={handleGridViewClick}
                  isSelected={displayGrid}
                />
              </div>
            </div>
            <div className="mb-6 ">
              {displayGrid ? (
                <GridView
                  adsData={favouriteAds}
                  isSelected={!displayGrid}
                  isFav={true}
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                />
              ) : (
                <ListView
                  adsData={favouriteAds}
                  isSelected={!displayGrid}
                  isFav={true}
                />
              )}
            </div>
          </Container>
        </ContainerFluid>
      )}
    </>
  );
};

export default Favourites;
