import React, { useEffect, useState } from "react";
import {
  FontAwesomeIcon,
  faBell,
  faAngleDown,
  faEllipsis,
  emptySearches,
} from "@Asset";
import toast from "react-hot-toast";
import {
  ContainerFluid,
  Container,
  ShareNode,
  SelectBox,
  ShareModel,
  PositionedMenu,
  HeaderHelmet,
  SearchInput,
  H2,
} from "@UI";
import NotificationModel from "./Model/Notification";
import RenameModel from "./Model/Rename";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import { HandleErrorMsg } from "@helper";
import Loader from "../UI/Loader";
import { useDispatch, useSelector } from "react-redux";
import {
  setAdvanceFiltersinBodyData,
  unSetBodyDataForSummaryReducer,
} from "@store/adsDataSlice";
import { useNavigate } from "react-router-dom";
import ProfileHeader from "../Settings/UI/ProfileHeader";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
import { TimeAgo } from "@helper";
import { Select } from "antd";

const MySearches = () => {
  const lang = useSelector(languageState);

  const { t } = useTranslate();
  const [savedSearches, setSavedSearches] = useState("");
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isRenameOpen, setIsRenameOpen] = useState(false);
  const [isShareModelOpen, setIsShareModelOpen] = useState(false);
  const [allSearches, setAllSearches] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const options = [
    {
      label: t("searches_recently_viewed"),
      value: t("searches_recently_viewed"),
    },
    {
      label: t("searches_recently_saved"),
      value: t("searches_recently_saved"),
    },
    {
      label: t("searches_with_new_ads_first"),
      value: t("searches_with_new_ads_first"),
    },
  ];
  const openNotificationModel = (event, item) => {
    event.stopPropagation();
    setIsNotificationOpen(true);
    setSelectedItem(item);
  };
  const closeNotificationModel = () => {
    setIsNotificationOpen(false);
  };
  const deleteSearch = async (itemId) => {
    try {
      const token = localStorage.getItem("token");
      const response = await clientBaseURL.delete(
        `${clientEndPoints.deleteSearch}/${itemId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.status >= 200 && response.status < 300) {
        toast.success(response?.data?.message);
        GetMySearches();
      }
    } catch (error) {
      if (error?.response) {
        toast.error(
          error?.response?.data?.error || error?.response?.data?.message
        );
      }
    }
  };
  const openRenameModel = (event) => {
    event.stopPropagation();
    setIsRenameOpen(true);
  };
  const closeRenameModel = () => {
    setIsRenameOpen(false);
  };
  const openShareModel = (event) => {
    event.stopPropagation();
    setIsShareModelOpen(true);
  };
  const closeShareModel = () => {
    setIsShareModelOpen(false);
  };
  const handleChange = (value) => {
    // console.log("change", value);
    setSavedSearches(value);
  };
  const generateMenuItems = (item) => {
    return [
      { label: t("rename_search"), onClick: openRenameModel },
      { label: t("delete"), onClick: () => deleteSearch(item.Id) },
    ];
  };

  useEffect(() => {
    GetMySearches();
  }, []);

  const GetMySearches = async () => {
    setLoading(true);
    let token = localStorage.getItem("token");
    try {
      let result = await clientBaseURL.get(clientEndPoints.mySearches, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (result?.status === 200) {
        setAllSearches(result?.data?.data);
      }
    } catch (error) {
      HandleErrorMsg("", error);
    } finally {
      setLoading(false);
    }
  };

  const GoToListing = (data) => {
    dispatch(unSetBodyDataForSummaryReducer());
    let prepareData = {};
    if (data?.Value) {
      data?.Value?.split("~")?.forEach((item) => {
        let temp = item?.split(":");
        prepareData = { ...prepareData, [temp[0]]: temp[1] };
      });
    }
    dispatch(setAdvanceFiltersinBodyData(prepareData));
    if (prepareData?.Category) {
      navigate(`/car-listing/${prepareData?.Category}`);
    } else {
      navigate(`/car-listing/All`);
    }
  };
  return (
    <ContainerFluid className="my-4">
      <ProfileHeader
        heading={t("my_saved_searches")}
        detail={t("my_saved_searches")}
      />
      <HeaderHelmet>
        <meta name="title" content="" />
        <meta name="description" content="" />
        <meta name="keywords" content="" />
        <title>Lisit My Saved Searches</title>
      </HeaderHelmet>
      <Container className="mx-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center justify-between mb-4">
          <SearchInput placeholder={t("save_searches")} />
          <div
          // className="border border-black"
          // dir={lang === "ar" ? "rtl" : "ltr"}
          >
            {/* <SelectBox
              dir={lang === "ar" ? "ltr" : "rtl"}
              options={options}
              label={t("sort_by")}
              // label="Sort by"
              size="small"
              className={`${lang === "ar" ? "text-right " : "text-left"
                }  min-w-52`}
              value={savedSearches}
              onChange={handleChange}
              required
            /> */}
            <Select
              onChange={handleChange}
              placeholder={t("sort_by")}
              value={savedSearches}
              options={options}
              className="w-full md:w-[300px]"
              size="large"
              popupClassName={lang === "ar" ? "listitselect" : ""}
            />
          </div>
        </div>

        {!loading ? (
          allSearches?.length > 0 ? (
            allSearches?.map((item) => (
              <div className="p-4 shadow-cards rounded-md mb-6 cursor-pointer">
                <div
                  className="flex justify-between mb-2 "
                  onClick={() => GoToListing(item)}
                >
                  <div className="flex flex-col justify-between">
                    {/*Add Bread crumbs here */}
                    <p className="font-normal text-secondary  text-[10px] xs:text-base font-Montserrat">
                      {item?.Name} . {item?.Value}
                    </p>
                    <p className="font-bold text-[10px]  xs:text-sm sm:text-xl font-Montserrat text-secondary pb-[18px]">
                      {item?.Name}
                    </p>

                    <p>
                      <span className="px-2 py-1 rounded bg-slate-100 font-medium text-xs">
                        {t("dubai")}
                      </span>
                    </p>
                  </div>
                  {/* <div className="flex">
                    <div className="relative w-28 border-2 z-20 left-24 border-white">
                      <img
                        src="https://images.pexels.com/photos/3874337/pexels-photo-3874337.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                        className="w-full rounded"
                        alt="ads"
                      />
                    </div>
                    <div className="relative w-28 border-2 z-10 left-14 border-white">
                      <img
                        src="https://images.pexels.com/photos/3874337/pexels-photo-3874337.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                        className="w-full rounded"
                        alt="ads"
                      />
                    </div>
                    <div className="relative w-28 border-2 z-0  border-white">
                      <img
                        src="https://images.pexels.com/photos/3874337/pexels-photo-3874337.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                        className="w-full rounded"
                        alt="ads"
                      />
                    </div>
                  </div> */}
                </div>
                <div className="flex flex-col sm:justify-between">
                  <p className="text-xs xs:text-sm font-Montserrat text-tertiary">
                    {t("saved_on")}: {TimeAgo(lang, item?.Time)}
                  </p>
                  <div className="flex justify-end">
                    <button
                      className="flex items-center font-semibold text-[7px] xs:text-sm hover:bg-slate-100 px-1 xs:px-2 py-1 rounded hover:transition-colors"
                      type="button"
                      onClick={(event) => openNotificationModel(event, item)}
                    >
                      <FontAwesomeIcon
                        icon={faBell}
                        className="w-3 h-3 xs:w-4 xs:h-4"
                      />
                      <span className="px-1">
                        {" "}
                        {t("notifications_email_and_push")}
                      </span>
                      <FontAwesomeIcon
                        icon={faAngleDown}
                        className="w-2 h-2 xs:w-4 xs:h-4"
                      />
                    </button>
                    <button
                      className="flex items-center font-semibold text-[8px] xs:text-sm hover:bg-slate-100 px-1 xs:px-2 py-1 rounded hover:transition-colors"
                      onClick={openShareModel}
                    >
                      <ShareNode className="w-2 h-2 xs:w-4 xs:h-4" />
                      <span className="px-1">{t("share")}</span>
                    </button>
                    <PositionedMenu
                      buttonContent={
                        <FontAwesomeIcon
                          icon={faEllipsis}
                          className="w-3 h-3 font-semibold"
                        />
                      }
                      items={generateMenuItems(item)} // Pass generated menu items
                      className="text-primary"
                    />
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col justify-center items-center h-[60vh]">
              <div className="mb-6 max-w-lg h-64">
                <img
                  src={emptySearches}
                  alt="no searches"
                  className="w-full h-full"
                />
              </div>
              <H2 className="font-semibold text-center font-Montserrat text-secondary text-xs xs:text-lg md:text-xl">
                {t("you_have_no_saved_searches_yet")}
              </H2>
              <p className="font-Montserrat text-center font-normal text-xs xs:text-sm md:text-lg mb-4">
                {t("saving_a_search_helps_you_find_your_item_faster")}
              </p>
            </div>
          )
        ) : (
          <div className="h-[40vh] flex justify-center items-center">
            <Loader width={50} height={50} />
          </div>
        )}
        {isNotificationOpen && (
          <NotificationModel
            closeModel={closeNotificationModel}
            selectedItem={selectedItem}
          /> // Pass the selected item
        )}
        {isRenameOpen && <RenameModel closeModel={closeRenameModel} />}
        {isShareModelOpen && <ShareModel closeModel={closeShareModel} />}
      </Container>
    </ContainerFluid>
  );
};

export default MySearches;
