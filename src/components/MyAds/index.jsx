import React, { useEffect, useState } from "react";
import { FontAwesomeIcon, faClock, faEllipsisVertical } from "@Asset"; // Import FontAwesomeIcon as per your project setup
import { ad1 } from "@Asset";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import moment from "moment";
import { Checkbox } from "antd";
import styles from "./myAds.module.css";
import myadsImg from "../../assets/images/myadsImg.svg";
import Loader from "../UI/Loader";
import { fetchSingleRecord, HandleErrorMsg } from "@helper";
import {
  ContainerFluid,
  Container,
  H2,
  H3,
  PositionedMenu,
  Delete,
  HeaderHelmet,
} from "@UI";
import {
  GetMyAdsCountsState,
  GetMyAdsDataLoading,
  GetMyAdsDataState,
  fetchMyAdsDataAll,
  selectedAdTypeState,
  setSelectedType,
} from "@store/myAdsSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import ProfileHeader from "../Settings/UI/ProfileHeader";
import { setEditAdsData } from "@store/adsSlice";
import { getTranslatedValue, TimeAgo } from "@helper";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";
import DeleteMessagePermission from "../UI/Model/DeleteMessagePermission";
const MyAds = () => {
  const btnsArray = [
    { _id: "All", name: "All", name_ar: "الجميع", count: 0 },
    { _id: "Active", name: "Active", name_ar: "نشيط", count: 0 },
    // { _id: "Drafts",name: t("All") count: 0 },
    { _id: "Rejected", name: "Rejected", name_ar: "مرفوض", count: 0 },
    { _id: "Pending", name: "Pending", name_ar: "قيد الانتظار", count: 0 },
    { _id: "Deleted", name: "Deleted", name_ar: "تم الحذف", count: 0 },
    { _id: "Expired", name: "Expired", name_ar: "منتهي الصلاحية", count: 0 },
  ];

  // const lang = "en";
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 990);
  const dispatch = useDispatch();
  const GetMyAdsData = useSelector(GetMyAdsDataState);
  const GetMyAdsCounts = useSelector(GetMyAdsCountsState);
  const selectedAdType = useSelector(selectedAdTypeState);
  const loading = useSelector(GetMyAdsDataLoading);
  const navigate = useNavigate();
  const [buttonsArray, setButtonsArray] = useState(btnsArray);
  const [itemsToDelete, setItemsToDelete] = useState([]);
  const [isCheckedAll, setIsCheckedAll] = useState(false);
  const [deleteAdsLoading, setDeleteAdsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [actionDeleteMyad, setActionDeleteMyad] = useState("");

  const generateMenuItems = (items) => {
    return [{ label: t("edit_ads"), onClick: () => editAds(items) }];
  };
  const editAds = (adsData) => {
    console.log("Ads Data", adsData);
    dispatch(setEditAdsData(adsData));
    navigate("/my-ads/edit-ads");
  };
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 990);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const settings = {
    infinite: false,
    slidesToShow: isMobile ? 2 : buttonsArray.length,
    slidesToScroll: 1,
    swipeToSlide: true,
    variableWidth: true,
  };
  useEffect(() => {
    dispatch(fetchMyAdsDataAll("all"));
    dispatch(setSelectedType("All"));
  }, []);
  function GetTitle(result) {
    let title = null;
    result?.data?.forEach((items) => {
      if (items?.name === "Title") {
        console.log("titlename", items?.name);
        console.log("title", items);
        title = getTranslatedValue(lang, items, "value");
      }
    });
    if (title) {
      return title;
    }
  }
  useEffect(() => {
    let tempArr = [...btnsArray];
    for (let i = 0; i < GetMyAdsCounts?.length; i++) {
      for (let j = 0; j < btnsArray?.length; j++) {
        if (GetMyAdsCounts[i]?._id === buttonsArray[j]?._id) {
          tempArr?.splice(j, 1, {
            _id: buttonsArray[j]?._id,
            name: buttonsArray[j]?.name,
            name_ar: buttonsArray[j]?.name_ar,
            count: GetMyAdsCounts[i]?.count,
          });

          break;
        }
      }
    }
    setButtonsArray([...tempArr]);
  }, [GetMyAdsCounts]);

  function GetModel(result) {
    let model = "";
    result?.data.forEach((items) => {
      if (items?.name === "Make") {
        model = getTranslatedValue(lang, items, "value");
      }
    });
    return model;
  }

  function GetUpdatedDate(dateData) {
    return moment(dateData).format("MMM D");
  }
  function GetExpiryDate(dateData) {
    let today = moment();
    let futureDate = moment(dateData);

    return futureDate.diff(today, "days");
  }
  function GetImg(adsData) {
    let imgData = null;
    adsData?.data?.forEach((items) => {
      if (items?.name === "Add Pictures") {
        imgData = items?.value;
      }
    });
    if (imgData) {
      if (Array.isArray(imgData)) {
        return imgData[0];
      } else {
        return imgData?.split(",")[0];
      }
    }
  }
  function GetAdsCategory(itemName) {
    if (itemName === "All") {
      dispatch(fetchMyAdsDataAll("all"));
      dispatch(setSelectedType(itemName));
    } else if (itemName === "Active") {
      dispatch(fetchMyAdsDataAll("active"));
      dispatch(setSelectedType(itemName));
    } else if (itemName === "Pending") {
      dispatch(fetchMyAdsDataAll("pending"));
      dispatch(setSelectedType(itemName));
    } else if (itemName === "Deleted") {
      dispatch(fetchMyAdsDataAll("deleted"));
      dispatch(setSelectedType(itemName));
    } else if (itemName === "Expired") {
      dispatch(fetchMyAdsDataAll("expired"));
      dispatch(setSelectedType(itemName));
    } else if (itemName === "Rejected") {
      dispatch(fetchMyAdsDataAll("rejected"));
      dispatch(setSelectedType(itemName));
    } else {
      dispatch(setSelectedType("All"));
      return;
    }
  }
  function GetMyAdsCategoryClasses(itemName) {
    if (selectedAdType === itemName) {
      return "mr-2 border-2 px-2 py-1 rounded-2xl border-primary bg-primary text-white";
    } else if (selectedAdType === itemName) {
      return "mr-2 border-2 px-2 py-1 rounded-2xl border-primary bg-primary text-white";
    } else if (selectedAdType === itemName) {
      return "mr-2 border-2 px-2 py-1 rounded-2xl border-primary bg-primary text-white";
    } else if (selectedAdType === itemName) {
      return "mr-2 border-2 px-2 py-1 rounded-2xl border-primary bg-primary text-white";
    } else if (selectedAdType === itemName) {
      return "mr-2 border-2 px-2 py-1 rounded-2xl border-primary bg-primary text-white";
    } else {
      return "mr-2 border-2 px-2 py-1 text-secondary border-secondary rounded-2xl";
    }
  }

  function GetStatusClass(statusname) {
    if (statusname === "Active") {
      return "bg-primary";
    } else if (statusname === "Pending") {
      return "bg-[#EEA950]";
    } else if (statusname === "Deleted") {
      return "bg-[#D11515]";
    } else if (statusname === "Draft") {
      return "bg-[#626465]";
    } else if (statusname === "Rejected") {
      return "bg-[#D11515]";
    } else if (statusname === "Expired") {
      return "bg-[#D11515]";
    }
  }

  const HandleCheckBoxClick = (event, item) => {
    if (event.target.checked) {
      setItemsToDelete([...itemsToDelete, item?._id]);
    } else {
      let temparr = [...itemsToDelete];
      temparr = temparr?.filter((itemsdata) => itemsdata !== item?._id);
      setItemsToDelete([...temparr]);
    }
  };

  function ShouldChecked(dataofItems) {
    let res = itemsToDelete?.find((itemsss) => itemsss === dataofItems?._id);
    if (res) {
      return true;
    } else {
      return false;
    }
  }

  const CheckedAllCheckBoxHandler = (event) => {
    let temparr = [];
    if (event?.target?.checked) {
      GetMyAdsData?.length > 0 &&
        GetMyAdsData?.forEach((item) => {
          temparr.push(item?._id);
        });
      setItemsToDelete([...temparr]);
      setIsCheckedAll(true);
    } else {
      setIsCheckedAll(false);
      setItemsToDelete([]);
    }
  };
  useEffect(() => {
    if (itemsToDelete?.length !== GetMyAdsData?.length) {
      setIsCheckedAll(false);
    }

    if (
      itemsToDelete?.length > 0 &&
      itemsToDelete?.length === GetMyAdsData?.length
    ) {
      setIsCheckedAll(true);
    }
  }, [itemsToDelete]);

  const DeleteModalOpen = () => {
    setIsModalOpen(true);
    setActionDeleteMyad("deleteMyad");
  };

  const HandleDeleteAds = async () => {
    setIsModalOpen(false);
    if (deleteAdsLoading) return;
    setDeleteAdsLoading(true);
    let token = localStorage.getItem("token");
    let bodyData = {
      data: {
        ad_ids: itemsToDelete?.length > 0 ? itemsToDelete : [],
      },
    };
    try {
      let result = await clientBaseURL.delete(clientEndPoints?.deleteMyads, {
        data: bodyData,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (result?.status >= 200 && result?.status < 300) {
        HandleErrorMsg(200, result?.data?.message || "deleted");
        GetAdsCategory(selectedAdType || "All");
        setIsCheckedAll(false);
        setItemsToDelete([]);
      }
    } catch (error) {
      HandleErrorMsg("", error);
    } finally {
      setDeleteAdsLoading(false);
    }
  };
  const handleNavigation = (items) => {
    const id = items?.["_id"];
    const link = fetchSingleRecord(items?.data, "ad_link");
    const urlLink =
      lang === "en" ? `${link?.value}/${id}` : `${link?.value_ar}/${id}`;
    navigate(`/ad/${urlLink}`);
  };

  return (
    <>
      {isMobile ? (
        <Container>
          <HeaderHelmet>
            <meta name="title" content="" />
            <meta name="description" content="" />
            <meta name="keywords" content="" />
            <title>Lisit My Ads</title>
          </HeaderHelmet>
          <img src={ad1} alt="Google Ads" className="mx-auto" />
          <div className="pt-4 pb-4 pl-2">
            {/* <H1 className="font-bold text-xl pt-2 pb-4 ">My Ads</H1> */}

            <Slider {...settings} className="flex">
              {/* <div className="items-start"> */}
              {buttonsArray?.map((item, index) => (
                <div className="flex">
                  <button
                    key={index}
                    className={GetMyAdsCategoryClasses(item?._id)}
                    onClick={() => GetAdsCategory(item?._id)}
                  >
                    {item?._id === "Pending"
                      ? t("under_review")
                      : getTranslatedValue(lang, item, "name")}{" "}
                    ({item?.count})
                  </button>
                </div>
              ))}
              {/* </div> */}
            </Slider>
          </div>

          <button
            className="fixed top-0 right-0 items-center py-5 pr-7 rounded "
            disabled={itemsToDelete?.length > 0 ? false : true}
            // onClick={HandleDeleteAds}
            onClick={DeleteModalOpen}
          >
            {deleteAdsLoading ? (
              <Loader width={16} height={16} />
            ) : (
              <Delete className="w-5 h-5" />
            )}
          </button>
          <H3
            className={`${
              lang === "ar" ? "mr-4" : ""
            } font-semibold font-Montserrat text-xl ml-3`}
          >
            {t("cars")}
          </H3>
          {!loading ? (
            GetMyAdsData?.length > 0 ? (
              GetMyAdsData?.map((items) => (
                <div
                  className=" items-center px-3 border-b border-tertiary py-4 "
                  key={items?._id}
                >
                  <div className="flex items-center">
                    <div className={styles["myadCheckboxWrapper"]}>
                      <Checkbox
                        className="mr-2"
                        style={{ padding: "10px" }}
                        checked={ShouldChecked(items)}
                        onChange={(e) => HandleCheckBoxClick(e, items)}
                      />
                    </div>
                    <div className="w-[90px] h-[90px]">
                      <img
                        src={GetImg(items)}
                        className="w-full h-full object-cover rounded cursor-pointer"
                        alt="ads"
                        onClick={() => handleNavigation(items)}
                      />
                    </div>
                    <div
                      className={`${
                        lang === "ar" ? "mr-2" : "ml-2"
                      } flex flex-col gap-1 w-full`}
                    >
                      <div className="flex justify-between">
                        <span
                          className={
                            "rounded-xl px-4 text-xs xs:text-sm py-1 font-semibold text-white " +
                            GetStatusClass(items?.status)
                          }
                        >
                          {t((items?.status).toLowerCase())}
                        </span>
                        {/* <Dots /> */}
                      </div>
                      <div className="text-xs xs:text-lg font-semibold font-Montserrat text-secondary">
                        {GetTitle(items)?.length > 50
                          ? GetTitle(items)?.substring(0, 50) + "..."
                          : GetTitle(items)}
                      </div>
                      {/* <div>
                        <span>{GetModel(items)}</span>
                        <p className="text-xs">
                          {t("last_updated")}:{" "}
                          {GetUpdatedDate(items?.updated_at)}
                        </p>
                      </div> */}
                    </div>
                  </div>
                  <div className="flex justify-between  ml-[10%] mr-[5%] pt-2">
                    <div className="flex items-center gap-1 font-semibold text-xs xs:text-sm py-1">
                      <FontAwesomeIcon icon={faClock} className="w-4 h-4" />
                      <span className="ml-2">
                        {t("ad_expire_in")} {TimeAgo(lang, items?.expired_at)}{" "}
                      </span>
                    </div>
                    {items?.status === "Drafts" && (
                      <button className="text-primary border border-primary rounded px-4 py-1 mt-1 w-full mr-[10%] text-sm font-semibold font-Montserrat">
                        {t("continue_posting_ad")}
                      </button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="h-[40vh] flex justify-center items-center flex-col gap-6 mt-4">
                <img src={myadsImg} alt="my ads" />
                <span className="font-Montserrat font-bold text-md">
                  {t("you_haven’t_placed_any_ads_yet")}
                </span>
              </div>
            )
          ) : (
            <div className="h-[40vh] flex justify-center items-center">
              <Loader width={35} height={35} />
            </div>
          )}
          <div className="py-5"></div>
        </Container>
      ) : (
        <ContainerFluid className="my-4">
          <ProfileHeader heading={t("my_ads")} detail={t("my_ads")} />
          <HeaderHelmet>
            <meta name="title" content="" />
            <meta name="description" content="" />
            <meta name="keywords" content="" />
            <title>Lisit My Ads</title>
          </HeaderHelmet>
          <Container>
            <div className="border-b border-tertiary pb-4 pl-4">
              {buttonsArray.map((item) => (
                <button
                  className={GetMyAdsCategoryClasses(item?._id)}
                  onClick={() => GetAdsCategory(item?._id)}
                >
                  {item?._id === "Pending"
                    ? t("under_review")
                    : getTranslatedValue(lang, item, "name")}{" "}
                  ({item?.count})
                </button>
              ))}
            </div>

            <div className="border-b border-tertiary pb-4 pl-4">
              <H2 className="font-bold text-xl py-4">{t("ads_listing")}</H2>
              <div className="flex justify-between pb-4">
                <div className="flex justify-center items-center">
                  <div className={styles["myadCheckboxWrapper"]}>
                    <Checkbox
                      className="mr-2"
                      style={{ padding: "10px" }}
                      checked={isCheckedAll ? true : false}
                      onChange={CheckedAllCheckBoxHandler}
                    />
                  </div>
                  <span className="font-Montserrat font-bold text-sm xs:text-xl text-secondary">
                    {itemsToDelete?.length || 0} {t("ads_selected")}
                  </span>
                </div>
                <button
                  className={` flex items-center px-6 py-[12px] gap-2 rounded justify-center ${
                    itemsToDelete?.length > 0 ? "bg-[#C7DA3D26]" : "bg-gray-100"
                  }`}
                  disabled={itemsToDelete?.length > 0 ? false : true}
                  // onClick={HandleDeleteAds}
                  onClick={DeleteModalOpen}
                  dir={lang === "ar" ? "ltr" : "rtl"}
                >
                  {deleteAdsLoading ? (
                    <Loader width={20} height={20} />
                  ) : (
                    <Delete className="text-gray-200" />
                  )}
                  <span className="text-sm text-primary font-Montserrat font-bold">
                    {t("delete")}
                  </span>
                </button>
              </div>
              <H3 className="font-bold font-Montserrat text-xl">{t("cars")}</H3>
            </div>
            {!loading ? (
              GetMyAdsData?.length > 0 ? (
                GetMyAdsData?.map((items) => (
                  <div
                    className="flex items-center  border-b border-tertiary py-4 "
                    key={items?._id}
                  >
                    <div className={styles["myadCheckboxWrapper"]}>
                      <Checkbox
                        className="mr-2"
                        style={{ padding: "10px" }}
                        checked={ShouldChecked(items)}
                        onChange={(e) => HandleCheckBoxClick(e, items)}
                      />
                    </div>
                    <div
                      className={`${
                        lang === "ar" ? "ml-3" : "mr-3"
                      } w-36 h-full `}
                    >
                      {" "}
                      {/* Set a fixed height */}
                      <img
                        src={GetImg(items)}
                        className="w-full h-full object-cover rounded cursor-pointer"
                        alt="ads"
                        onClick={() => handleNavigation(items)}
                      />
                    </div>

                    {lang == "ar" ? "\u00A0\u00A0" : ""}
                    <div className=" flex flex-col w-full ml-3">
                      <div className="flex justify-between">
                        <span
                          className={
                            "flex items-center justify-center rounded-xl px-4 text-sm py-1 font-semibold text-white " +
                            GetStatusClass(items?.status)
                          }
                        >
                          {items?.status === "Pending"
                            ? t("under_review")
                            : t((items?.status).toLowerCase())}
                        </span>
                        <PositionedMenu
                          buttonContent={
                            <FontAwesomeIcon
                              icon={faEllipsisVertical}
                              className="w-3 h-3 font-semibold"
                            />
                          }
                          items={generateMenuItems(items)} // Pass generated menu items
                          className="text-primary"
                        />
                      </div>
                      <div className="flex flex-col gap-1 mt-1">
                        <div className=" text-lg font-semibold font-Montserrat text-secondary">
                          {GetTitle(items)?.length > 80
                            ? GetTitle(items)?.substring(0, 80) + "..."
                            : GetTitle(items)}
                        </div>
                        {items?.status !== "Pending" && (
                          <div>
                            <span className="mr-2">{GetModel(items)}</span>
                            {lang == "ar" ? "\u00A0" : ""}
                            <span className="">
                              {t("last_updated")}:{" "}
                              {TimeAgo(lang, items?.updated_at)}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          {items?.status !== "Pending" && (
                            <div className="flex items-center font-semibold text-sm">
                              <FontAwesomeIcon
                                icon={faClock}
                                className="w-4 h-4"
                              />
                              {lang == "ar" ? "\u00A0" : ""}
                              <span className="ml-2">
                                {t("ad_expire")} {lang == "ar" ? "\u00A0" : ""}
                                {TimeAgo(lang, items?.expired_at)}
                              </span>
                            </div>
                          )}
                        </div>
                        {items?.status === "Drafts" && (
                          <button
                            className="text-primary border border-primary rounded px-4 py-1 text-sm font-semibold font-Montserrat"
                            type="button"
                          >
                            {t("continue_posting_ad")}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-[40vh] flex justify-center items-center flex-col gap-6">
                  <img src={myadsImg} alt="my ads" />
                  <span className="font-Montserrat font-bold text-md">
                    {t("you_haven’t_placed_any_ads_yet")}
                  </span>
                </div>
              )
            ) : (
              <div className="h-[40vh] flex justify-center items-center">
                <Loader width={35} height={35} />
              </div>
            )}
          </Container>
        </ContainerFluid>
      )}

      {isModalOpen == true ? (
        <DeleteMessagePermission
          actionDeleteMyad={actionDeleteMyad}
          setActionDeleteMyad={setActionDeleteMyad}
          setIsModalOpen={setIsModalOpen}
          isOpen={isModalOpen}
          HandleDeleteAds={HandleDeleteAds}
        />
      ) : null}
    </>
  );
};

export default MyAds;
