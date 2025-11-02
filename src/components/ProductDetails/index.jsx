import React, { useEffect, Fragment, useState } from "react";
import {
  faSolidHeart,
  faRegularHeart,
  FontAwesomeIcon,
  faSolidLocationDot,
  Avatar,
  faPhone,
  faWhatsapp,
  faComment,
  faShareNodes,
  KmImage,
  TrimImage,
  DoorImage,
  RegionalImage,
  CalendarImage,
  WheelsImage,
  UsageImage,
  SystemImage,
  ModelImage,
  BodyConditionImage,
  MakeImage,
} from "@Asset";
import {
  H1,
  H2,
  H3,
  ContainerFluid,
  Container,
  Wrapper,
  AdsDetailsTable,
  ShareModel,
  GridCard,
  Share,
  ShowPhoneNumber,
  HeaderHelmet,
} from "@UI";
import { numberWithCommas, getTranslatedValue } from "@helper";
import { LeftArrows, RightArrows } from "@UI/Arrows";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import toast from "react-hot-toast";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import ReportSpam from "./Models/ReportSpam";
import Carousel from "./Carousel";
import ReportAds from "./Models/ReportAds";

import { openLoginModel } from "@store/modelSlice"; // Replace with correct import path
import {
  openReportAdsModel,
  closeReportAdsModel,
  openSpamModel,
  closeSpamModel,
  openComplainModel,
  closeComplainModel,
  closeShareModel,
  openShareModel,
} from "@store/adsModelSlice";
import { useDispatch, useSelector } from "react-redux";
import ReportComplain from "./Models/ReportComplain";
import { fetchSingleRecord, HandleErrorMsg } from "@helper";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { fetchSpecificSummary } from "@store/adsSpecificSummary";
import { ReportedAdState } from "@store/loginSlice";
import moment from "moment";
import { Loader, DeleteMessagePermission, MessagePermission } from "@UI";
import RenderGoogleMap from "@utilities/maps/RenderGoogleMap";
import { setUserInformation } from "@store/userSpecificAdsSlice";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";
import { TimeAgo } from "@helper";
import { chatNotificationNavigationAction } from "@store/navigationOnNotificationSlice";
import { websiteURL } from "@api/config";
import { setShareLink } from "@store/authSlice";

const ProductDetails = () => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();
  const urllocation = useLocation();
  const currentPath = urllocation.pathname;
  const adsPath = websiteURL + currentPath;
  const param = useParams();
  const link = param?.["*"];
  const linkArray = link?.split("/");
  const id = linkArray[linkArray?.length - 1];
  const dispatch = useDispatch();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 990);
  const [reloadIsLoading, setReloadIsLoading] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [isPhoneModelOpen, setIsPhoneModelOpen] = useState(false);
  const [favouriteAds, setFavouriteAds] = useState([]);
  const [isFavourite, setIsFavourite] = useState(false);
  const [openModal, setOpenModal] = useState(false); // State to control modal
  const navigate = useNavigate(); // Initialize the useNavigate hook
  const isLoggedIn = useSelector((state) => state.login.isLoggedIn);
  const cutoffLength = 200;
  const isShareModelOpen = useSelector(
    (state) => state.adsModel.shareModelOpen
  );
  const loggedUserID = useSelector((state) => state?.login?.userData?.ID);
  const isSpamModelOpen = useSelector((state) => state?.adsModel?.spamAdsOpen);
  const isComplainModelOpen = useSelector(
    (state) => state?.adsModel?.complainAdsOpen
  );
  const isReportModelOpen = useSelector(
    (state) => state?.adsModel?.reportAdsOpen
  );
  const adsSpecificSummarydata = useSelector(
    (state) => state?.adsSpecificSummary?.adsSummaryData
  );
  const singleAdData = adsSpecificSummarydata?.data;
  const adsData = singleAdData?.length > 0 ? singleAdData[0] : "";
  const [isOpen, SetisOpen] = useState(false);
  const [actionStatus, SetActionStatus] = useState();
  const [blockIds, setBlockIds] = useState();

  //////////////////////////////////Data Preparation/////////////////////////////////////

  useEffect(() => {
    dispatch(fetchSpecificSummary(id));
  }, [id, dispatch]);

  //////////////////////////////////Data Preparation/////////////////////////////////////
  const createdAt = adsData?.["created_at"];
  const createdBy = adsData?.["created_by"]?.[0];
  const userData = {
    ID: createdBy?.["_id"],
    Email: createdBy?.["email"],
    Name: createdBy?.["name"],
    PhoneNumber: createdBy?.["phoneNumber"],
    ProfilePicture: createdBy?.["profilePicture"],
    RegisteredAt: createdBy?.["registeredAt"],
  };

  const adsCategory = fetchSingleRecord(adsData?.data, "Category");
  const adsPictures = fetchSingleRecord(adsData?.data, "add pictures");
  const ImagesArray = Array.isArray(adsPictures?.value)
    ? adsPictures?.value
    : adsPictures?.value?.split(",");
  const adsDescription = fetchSingleRecord(adsData?.data, "description");
  const trim = fetchSingleRecord(adsData?.data, "trim");
  const year = fetchSingleRecord(adsData?.data, "year");
  const kilometers =
    fetchSingleRecord(adsData?.data, "kilometers") ||
    fetchSingleRecord(adsData?.data, "milage");
  const regionalSpec = fetchSingleRecord(adsData?.data, "regional spec");
  const doors = fetchSingleRecord(adsData?.data, "doors");
  const title = fetchSingleRecord(adsData?.data, "title");
  const price = fetchSingleRecord(adsData?.data, "price");

  const mechanicalCondition = fetchSingleRecord(
    adsData?.data,
    "mechanical condition"
  );
  const seatingCapacity = fetchSingleRecord(adsData?.data, "seating capacity");
  const bodyType = fetchSingleRecord(adsData?.data, "body type");
  const transmissionType = fetchSingleRecord(
    adsData?.data,
    "transmission type"
  );
  const engineCapacity = fetchSingleRecord(
    adsData?.data,
    "engine capacity (cc)"
  );
  const horsePower = fetchSingleRecord(adsData?.data, "horse power");
  const make = fetchSingleRecord(adsData?.data, "make");
  const model = fetchSingleRecord(adsData?.data, "model");
  const bodyCondition = fetchSingleRecord(adsData?.data, "body condition");
  const warranty = fetchSingleRecord(adsData?.data, "warranty");
  const fuel = fetchSingleRecord(adsData?.data, "fuel");
  const noOfCylinders = fetchSingleRecord(adsData?.data, "no. of cylinders");
  const exteriorColor = fetchSingleRecord(adsData?.data, "exterior color");
  const interiorColor = fetchSingleRecord(adsData?.data, "interior color");
  const usage = fetchSingleRecord(adsData?.data, "Usage");
  const finalDriveSystem = fetchSingleRecord(
    adsData?.data,
    "final drive system"
  );
  const wheels = fetchSingleRecord(adsData?.data, "wheels");
  const manufacturer = fetchSingleRecord(adsData?.data, "manufacturer");
  const engineSize = fetchSingleRecord(adsData?.data, "engine size");

  const extras = fetchSingleRecord(adsData?.data, "extras");

  const location = fetchSingleRecord(adsData?.data, "Add Location");
  const metaTitle = fetchSingleRecord(adsData?.data, "meta_title");
  const metaDescription = fetchSingleRecord(adsData?.data, "meta_description");

  ///////////////////////////////location////////////////////
  const [locationAddressState, setLocationState] = useState(null);
  const [locationCordinatesState, setLocationCoordinatesState] = useState([]);
  ///////////////////////////////////////////Similar Ads Data And Settings to show them in slider///////////////////
  const similarAds = adsSpecificSummarydata?.similar_ads;
  const carsOverview = [
    {
      label: getTranslatedValue(lang, trim, "name"),
      value: getTranslatedValue(lang, trim, "value"),
      iconSrc: TrimImage,
    },
    {
      label: getTranslatedValue(lang, year, "name"),
      value: getTranslatedValue(lang, year, "value"),
      iconSrc: CalendarImage,
    },
    {
      label: getTranslatedValue(lang, kilometers, "name"),
      value: numberWithCommas(getTranslatedValue(lang, kilometers, "value")),
      iconSrc: KmImage,
    },
    {
      label: getTranslatedValue(lang, regionalSpec, "name"),
      value: getTranslatedValue(lang, regionalSpec, "value"),
      iconSrc: RegionalImage,
    },
    {
      label: getTranslatedValue(lang, doors, "name"),
      value: getTranslatedValue(lang, doors, "value"),
      iconSrc: DoorImage,
    },
  ];
  const motorcycleOverview = [
    {
      label: getTranslatedValue(lang, usage, "name"),
      value: getTranslatedValue(lang, usage, "value"),
      iconSrc: UsageImage,
    },
    {
      label: getTranslatedValue(lang, kilometers, "name"),
      value: numberWithCommas(getTranslatedValue(lang, kilometers, "value")),
      iconSrc: KmImage,
    },
    {
      label: getTranslatedValue(lang, year, "name"),
      value: getTranslatedValue(lang, year, "value"),
      iconSrc: CalendarImage,
    },
    {
      label: getTranslatedValue(lang, finalDriveSystem, "name"),
      value: getTranslatedValue(lang, finalDriveSystem, "value"),
      iconSrc: SystemImage,
    },
    {
      label: getTranslatedValue(lang, wheels, "name"),
      value: getTranslatedValue(lang, wheels, "value"),
      iconSrc: WheelsImage,
    },
  ];
  const heavyvehclesOverview = [
    {
      label: getTranslatedValue(lang, make, "name"),
      value: getTranslatedValue(lang, make, "value"),
      iconSrc: MakeImage,
    },
    {
      label: getTranslatedValue(lang, model, "name"),
      value: getTranslatedValue(lang, model, "value"),
      iconSrc: ModelImage,
    },
    {
      label: getTranslatedValue(lang, kilometers, "name"),
      value: numberWithCommas(getTranslatedValue(lang, kilometers, "value")),
      iconSrc: KmImage,
    },
    {
      label: getTranslatedValue(lang, year, "name"),
      value: getTranslatedValue(lang, year, "value"),
      iconSrc: CalendarImage,
    },
    {
      label: getTranslatedValue(lang, bodyCondition, "name"),
      value: getTranslatedValue(lang, bodyCondition, "value"),
      iconSrc: BodyConditionImage,
    },
  ];
  const adsDetails = [
    {
      label: getTranslatedValue(lang, bodyType, "name"),
      value: getTranslatedValue(lang, bodyType, "value"),
    },
    {
      label: getTranslatedValue(lang, fuel, "name"),
      value: getTranslatedValue(lang, fuel, "value"),
    },
    {
      label: getTranslatedValue(lang, transmissionType, "name"),
      value: getTranslatedValue(lang, transmissionType, "value"),
    },
    {
      label: getTranslatedValue(lang, horsePower, "name"),
      value: getTranslatedValue(lang, horsePower, "value"),
    },
    {
      label: getTranslatedValue(lang, noOfCylinders, "name"),
      value: getTranslatedValue(lang, noOfCylinders, "value"),
    },
    {
      label: getTranslatedValue(lang, warranty, "name"),
      value: getTranslatedValue(lang, warranty, "value"),
    },
    {
      label: getTranslatedValue(lang, interiorColor, "name"),
      value: getTranslatedValue(lang, interiorColor, "value"),
    },
    {
      label: getTranslatedValue(lang, exteriorColor, "name"),
      value: getTranslatedValue(lang, exteriorColor, "value"),
    },

    {
      label: getTranslatedValue(lang, mechanicalCondition, "name"),
      value: getTranslatedValue(lang, mechanicalCondition, "value"),
    },

    {
      label: getTranslatedValue(lang, seatingCapacity, "name"),
      value: getTranslatedValue(lang, seatingCapacity, "value"),
    },

    {
      label: getTranslatedValue(lang, engineCapacity, "name"),
      value: getTranslatedValue(lang, engineCapacity, "value"),
    },
    {
      label: getTranslatedValue(lang, manufacturer, "name"),
      value: getTranslatedValue(lang, manufacturer, "value"),
    },

    {
      label: getTranslatedValue(lang, engineSize, "name"),
      value: getTranslatedValue(lang, engineSize, "value"),
    },

    {
      label: getTranslatedValue(lang, extras, "name"),
      value: getTranslatedValue(lang, extras, "value"),
    },
  ];
  const settings = {
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    swipeToSlide: true,
    variableWidth: true,
  };

  const settingsNew = {
    dots: false,
    infinite: true,
    arrows: true,
    speed: 300,
    variableWidth: false,
    centerMode: true,
    focusOnSelect: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    cssEase: "linear",
    nextArrow: <RightArrows />,
    prevArrow: <LeftArrows />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          arrows: true,
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: true,
          dots: false,
          variableWidth: false,
        },
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
    ],
  };

  ///////////////////////////////////reportedAdsVariables//////////////
  const ReportedAdFromLoginState = useSelector(ReportedAdState);
  useEffect(() => {
    dispatch(setUserInformation(userData));
  }, [userData]);
  useEffect(() => {
    CanUserReport();
  }, [ReportedAdFromLoginState]);

  function CanUserReport() {
    let shouldReport = true;
    if (ReportedAdFromLoginState && ReportedAdFromLoginState?.length > 0) {
      ReportedAdFromLoginState?.forEach((items) => {
        if (items === id) {
          shouldReport = false;
        }
      });
    }
    return shouldReport;
  }
  ////////////////////////////reportedAds//////////////////

  useEffect(() => {
    if (location?.value) {
      let tempLoc = location?.value?.split("_");
      setLocationState(tempLoc[0]);
      if (tempLoc[1] && tempLoc[2]) {
        setLocationCoordinatesState([tempLoc[1], tempLoc[2]]);
      }
    }
  }, [location]);
  ///////////location end//////////////////////////////////
  //useEffect to fetch all data of this page///////
  useEffect(() => {
    dispatch(fetchSpecificSummary(id));
  }, [id, dispatch]);
  //////******************* ///////

  const checkFavourite = () => {
    let isFav = false;
    for (let i = 0; i < favouriteAds?.length; i++) {
      if (id === favouriteAds[i]) {
        isFav = true;
        break; // Exit loop once a match is found
      }
    }
    setIsFavourite(isFav);
  };
  const fetchFavouriteAds = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await clientBaseURL.get(clientEndPoints.getUserProfile, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.status >= 200 && response.status < 300) {
        setFavouriteAds(response?.data?.data?.FavouriteAds);
      }
    } catch (error) {
      console.error(
        "User profile not fetched due to user not loggedIn token is missing."
      );
    }
  };
  useEffect(() => {
    fetchFavouriteAds();
  }, []);

  useEffect(() => {
    checkFavourite();
  }, [favouriteAds]);

  const handleFavourite = async () => {
    if (isLoggedIn) {
      setIsFavourite((prevIsFavourite) => !prevIsFavourite); // Update state based on previous value
      // setIsFavourite(true);
      const token = localStorage.getItem("token");
      try {
        const response = await clientBaseURL.post(
          clientEndPoints.favouriteAds,
          {
            Id: id,
            IsFav: !isFavourite, // Use the updated state value
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (response.status >= 200 && response.status < 300) {
          fetchFavouriteAds();
          toast.success(response?.data?.message);
        }
      } catch (error) {
        if (error?.response) {
          toast.error(
            error?.response?.data?.error ||
            error?.response?.data?.message ||
            "Something went wrong!"
          );
        }
      }
    } else {
      dispatch(openLoginModel());
    }
  };

  const handleReloadChat = async (to, refid) => {
    try {
      setReloadIsLoading(true); // Set loading to true
      const token = localStorage.getItem("token");

      const refreshedResponse = await clientBaseURL.get(
        `${clientEndPoints.GETSpecificChat}?to=${to}&refid=${refid}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const refreshedMessagesArray = refreshedResponse?.data?.data;
      if (refreshedMessagesArray?.length > 0) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error("Error reloading chat:", error);
      HandleErrorMsg("", error);
      // Handle the error as needed
    } finally {
      setReloadIsLoading(false); // Set loading to false when request is completed
    }
  };
  // get unblock information function is start from here
  const checkBlockInfo = async (toId, adId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await clientBaseURL.get(
        `${clientEndPoints.GETSpecificChat}?to=${toId}&refid=${adId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response?.status >= 200 && response.status < 300) {
        SetActionStatus(response?.data?.blockInfo);
        return response?.data?.blockInfo;
      }
    } catch (error) {
      HandleErrorMsg("", error);
    }
  };
  // get unblock information function is end here

  // Function to handle click on "Chat with seller" button
  const startChat = async () => {
    setBlockIds({ to: adsData?.created_by[0]?._id, refid: adsData?._id });
    try {
      const blockinfo = await checkBlockInfo(
        adsData?.created_by[0]?._id,
        adsData?._id
      );

      if (isLoggedIn) {
        if (blockinfo?.status === false) {
          let isStartChat = await handleReloadChat(userData?.ID, id);
          if (isStartChat) {
            navigate("/chats");
            dispatch(
              chatNotificationNavigationAction({
                toId: adsData?.created_by[0]?._id,
                refId: adsData?._id,
              })
            );
          } else {
            setOpenModal(true); // Open the modal when the button is clicked
            dispatch(
              chatNotificationNavigationAction({
                toId: userData?.ID,
                refId: id,
              })
            );
          }
        } else {
          SetisOpen(true);
          if (blockinfo?.blocked_by == "me") {
            SetActionStatus("me");
          } else {
            SetActionStatus("you");
          }
        }
      } else {
        dispatch(openLoginModel());
      }
    } catch (error) {
      HandleErrorMsg("", error);
    }
  };
  const handleWhatsapp = () => {
    window.open(`https://wa.me/${userData?.PhoneNumber}`, "_blank");
  };

  const showPhoneNumberModel = () => {
    if (isLoggedIn === true) {
      setIsPhoneModelOpen(true);
    } else {
      dispatch(openLoginModel());
    }
  };
  const hidePhoneNumberModel = () => {
    setIsPhoneModelOpen(false);
  };
  // Function to handle closing of the modal
  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const buttonsData = [
    {
      iconSrc: faPhone,
      text: isMobile ? t("call") : t("show_phone_number"),
      className: isMobile
        ? `border border-gray-300 bg-white text-secondary ${loggedUserID === userData.ID ? "hidden" : ""
        }`
        : `bg-primary text-white ${loggedUserID === userData.ID ? "hidden" : ""
        }`,
      iconColor: isMobile ? "text-red-600" : "text-secondary", // New property for icon color
      onClick: () => showPhoneNumberModel(),
    },
    {
      iconSrc: faWhatsapp,
      text: t("whatsapp"),
      className: `border border-gray-300 hover:bg-primary hover:text-white ${loggedUserID === userData.ID ? "hidden" : ""
        }`,
      onClick: () => handleWhatsapp(),
    },
    {
      iconSrc: faComment,
      text: isMobile ? t("chat") : t("chat_with_seller"),
      className: `border border-gray-300  hover:bg-primary hover:text-white ${loggedUserID === userData.ID ? "hidden" : ""
        }`,
      onClick: loggedUserID !== userData.ID ? () => startChat() : undefined,
      disabled: loggedUserID === userData.ID,
    },
  ];

  // Function to toggle the full description visibility
  const toggleDescription = () => {
    setShowFullDescription(!showFullDescription);
  };
  const openShareModelFunc = () => {
    dispatch(setShareLink(adsPath));
    dispatch(openShareModel());
  };
  const closeShareModelFunc = () => {
    dispatch(closeShareModel());
  };
  const openReportAdsModelFunc = () => {
    dispatch(openReportAdsModel());
  };
  const closeReportAdsModelFunc = () => {
    dispatch(closeReportAdsModel());
  };
  const openSpamModelFunc = () => {
    dispatch(closeReportAdsModel()); // Close ReportAds model
    dispatch(openSpamModel()); // Open Spam model
  };
  const closeSpamModelFunc = () => {
    dispatch(closeSpamModel()); // Close Spam model
  };
  const openComplainModelFunc = () => {
    dispatch(closeReportAdsModel()); // Close ReportAds model
    dispatch(openComplainModel()); // Open Spam model
  };
  const closeComplainModelFunc = () => {
    dispatch(closeComplainModel()); // Close Spam model
  };
  const goBackFromSpam = () => {
    dispatch(closeSpamModel());
    dispatch(openReportAdsModel());
  };
  const goBackFromComplain = () => {
    dispatch(closeComplainModel());
    dispatch(openReportAdsModel());
  };

  // Function to handle confirmation of starting chat
  const handleStartChatConfirmation = async () => {
    const token = localStorage.getItem("token");
    const message = "I am interested in your item. Is it available or not"; // Set the message content
    const to = userData?.ID; // Get the ID of the user who created the ad
    const refid = id; // Get the ID of the ad

    try {
      const response = await clientBaseURL.post(
        clientEndPoints.SendMessage,
        {
          data: {
            message: message,
            to: to,
            refid: refid,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.status >= 200 && response.status < 300) {
        setOpenModal(false); // Close the modal
        toast.success(response?.data?.message);
        navigate("/chats"); // Navigate to the /chats route
      }
    } catch (error) {
      if (error?.response) {
        toast.error(
          error?.response?.data?.error ||
          error?.response?.data?.message ||
          "Something went wrong!"
        );
      }
    }
  };
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [link]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 990);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <Fragment>
      {ImagesArray?.length > 0 && (
        <>
          <meta property="og:image" content={`${ImagesArray[0]}?imwidth=800`} />
        </>
      )}
      {isMobile ? (
        <ContainerFluid>
          <HeaderHelmet>
            <meta
              name="title"
              content={lang === "en" ? metaTitle?.value : metaTitle?.value_ar}
            />
            <meta property="og:title"
              content={lang === "en" ? metaTitle?.value : metaTitle?.value_ar}
            />
            <meta
              name="description"
              content={
                lang === "en"
                  ? metaDescription?.value
                  : metaDescription?.value_ar
              }
            />
            <meta property="og:description"
              content={
                lang === "en"
                  ? metaDescription?.value
                  : metaDescription?.value_ar
              } />

            <title>
              {title && lang === "en"
                ? title?.value?.length > 100
                  ? `${title?.value?.substring(0, 100)}...`
                  : title?.value
                : title?.value_ar?.length > 100
                  ? `${title?.value_ar?.substring(0, 100)}...`
                  : title?.value_ar}
            </title>
          </HeaderHelmet>
          <div className="relative">
            {ImagesArray?.length > 0 && <Carousel adsImages={ImagesArray} />}
            <Wrapper
              className={`${lang === "ar"
                ? "absolute left-0 ml-4 "
                : "absolute right-0 mr-4"
                } bottom-0 `}
            >
              <div className="flex gap-2">
                <button
                  className={`text-center bg-white shadow-xl rounded-full text-primary p-2 md:p-3 font-semibold font-Montserrat text-sm max-w-max   md:px-4 mr-4  ${isLoggedIn && loggedUserID === userData.ID
                    ? "disabled disabled:cursor-not-allowed"
                    : ""
                    }`}
                  type="button"
                  onClick={
                    isLoggedIn && loggedUserID !== userData.ID
                      ? handleFavourite
                      : undefined
                  }
                  disabled={isLoggedIn && loggedUserID === userData.ID}
                >
                  <FontAwesomeIcon
                    icon={isFavourite ? faSolidHeart : faRegularHeart}
                    className="text-primary w-4 h-4 sm:w-6 sm:h-6  text-sm"
                  />
                </button>
                <button
                  type="button"
                  className="text-center bg-white shadow-2xl rounded-full text-primary font-semibold font-Montserrat text-sm max-w-max px-2 md:px-4"
                  onClick={openShareModelFunc}
                >
                  <FontAwesomeIcon
                    icon={faShareNodes}
                    className="text-secondary w-4 h-4 sm:w-6 sm:h-6 text-sm"
                  />
                </button>
              </div>
            </Wrapper>
          </div>

          <button className="text-primary text-sm sm:text-lg font-bold px-2 py-1">
            <span className="ml-2">
              {price &&
                `${t("aed")} ${lang === "en"
                  ? numberWithCommas(price?.value)
                  : numberWithCommas(price?.value_ar)
                }`}
            </span>
          </button>
          <Container className="my-3 px-4">
            <H1 className="font-semibold text-sm xs:text-lg sm:text-2xl mb-4">
              {title && lang === "en" ? title?.value : title?.value_ar}
            </H1>
          </Container>
          <Container>
            <hr className="border-slate-400 h-4 pb-4"></hr>
            {/* Ads Details */}
            <div className="mb-4 px-4">
              <H2 className="font-bold text-lg sm:text-xl text-secondary mb-4">
                {t("additional_details")}
              </H2>
              <AdsDetailsTable details={adsDetails} />
            </div>

            <hr className="border-slate-400 h-4 pb-4"></hr>
            {/* Ads Description */}
            <div className="mb-6 px-4">
              <h2 className="font-bold text-lg xs:text-xl text-secondary mb-4">
                {adsDescription && lang === "en"
                  ? adsDescription?.name
                  : adsDescription?.name_ar}
              </h2>
              <p className="text-[13px] xs:text-sm">
                {/* Display the text based on the state and the cutoff length */}
                {showFullDescription && adsDescription
                  ? getTranslatedValue(lang, adsDescription, "value")
                  : `${getTranslatedValue(lang, adsDescription, "value").slice(
                    0,
                    cutoffLength
                  )}${getTranslatedValue(lang, adsDescription, "value").length >
                    cutoffLength
                    ? "..."
                    : ""
                  }`}
              </p>
              {/* Show Read More button only if text is longer */}
              {adsDescription?.value?.length > cutoffLength && (
                <button
                  onClick={toggleDescription}
                  className="text-primary font-medium mt-2 block"
                >
                  {showFullDescription ? t("read_less") : t("read_more")}
                </button>
              )}
            </div>

            <hr className="border-slate-400 h-4 pb-4"></hr>

            {/* Dealer Info */}
            <div
              className="mb-6 px-4 cursor-pointer"
              onClick={() => navigate("/userads")}
            >
              <div className="flex items-center gap-2 justify-between">
                <div className="font-medium text-secondary">
                  <div className="text-secondary text-sm font-normal font-Montserrat">
                    <p className="text-lg font-bold">{t("dealer_info")}</p>
                    {userData?.Name}
                  </div>
                </div>
                <img
                  className="w-14 h-14 rounded mt-2"
                  src={
                    userData?.ProfilePicture?.length > 0
                      ? userData?.ProfilePicture
                      : Avatar
                  }
                  alt="user"
                />
              </div>
            </div>

            <hr className="border-slate-400 h-4 pb-4"></hr>

            {/* location */}
            <div className="mb-4 px-4">
              {locationAddressState && (
                <>
                  <H2 className="font-bold text-xl text-secondary mb-4">
                    {t("location")}
                  </H2>
                  <p className="font-normal font-Montserrat text-sm mb-4">
                    {locationAddressState}
                  </p>
                </>
              )}
              {/*Map code goes here for time being image is placed after that image should be removed. */}

              {locationCordinatesState?.length === 2 && (
                <div style={{ width: "100%" }}>
                  <RenderGoogleMap coord={locationCordinatesState} />
                </div>
              )}
              {/* <img src={map} className="mb-6" alt="Google map" /> */}
            </div>

            <hr className="border-slate-400 h-4 pb-4"></hr>
            {/* Report */}
            <div className="flex justify-center mb-4">
              {/* Is there an issue?{" "} */}
              <button
                className="text-primary cursor-pointer font-semibold"
                onClick={openReportAdsModelFunc}
              >
                {t("report_this_ad")}
              </button>
            </div>
            {/* Similar Ads Div  */}

            <div className="mb-4 px-4">
              <H2 className="font-bold text-xl text-secondary mb-4">
                {t("similar_ads")}
              </H2>
              <div className="grid grid-cols-1 gap-5 place-content-center mb-4 ml-2 ">
                <Slider {...settings}>
                  {similarAds?.map((ads) => (
                    <GridCard
                      key={ads._id}
                      id={ads._id}
                      title={fetchSingleRecord(ads?.data, "title")}
                      pictures={fetchSingleRecord(ads?.data, "add pictures")}
                      year={fetchSingleRecord(ads?.data, "year")}
                      location={fetchSingleRecord(ads?.data, "emirates")}
                      kilometers={fetchSingleRecord(ads?.data, "kilometers")}
                      price={fetchSingleRecord(ads?.data, "price")}
                      time={moment(ads?.created_at).fromNow()}
                    />
                  ))}
                </Slider>
              </div>
            </div>

            <hr className="border-slate-400 h-4 pb-12"></hr>

            <div className="fixed bottom-0 z-10 w-full shadow-2xl">
              <div className=" bg-white py-3 px-auto">
                <div className="flex flex-wrap justify-evenly items-center max-w-[50rem]">
                  {buttonsData?.map((items, index) => (
                    <button
                      className={`flex items-center justify-between rounded-md font-medium text-sm px-2 py-1 mx-1 mb-1 sm:text-lg ${items?.className
                        } ${lang === "ar" ? "gap-1" : ""}`}
                      key={index}
                      onClick={items.onClick}
                    >
                      <FontAwesomeIcon
                        icon={items?.iconSrc}
                        className={`text-xs xs:text-xl ${isMobile ? "text-primary" : "text-black"
                          }`} // Apply color conditionally
                      />

                      <span className="ml-2"> {items?.text}</span>
                    </button>
                  ))}

                  {/* {/ Modal for confirmation /} */}
                  <div className="border border-black">
                    <MessagePermission
                      open={openModal}
                      handleClose={handleCloseModal}
                      handleConfirmation={handleStartChatConfirmation}
                    />
                  </div>
                  {isPhoneModelOpen && (
                    <ShowPhoneNumber
                      closeModel={hidePhoneNumberModel}
                      userData={userData}
                    />
                  )}
                </div>
              </div>
            </div>
          </Container>
          {isReportModelOpen && (
            <ReportAds
              closeModel={closeReportAdsModelFunc}
              openSpamModelFunc={openSpamModelFunc}
              openComplainModelFunc={openComplainModelFunc}
            />
          )}
          {isSpamModelOpen && (
            <ReportSpam
              closeModel={closeSpamModelFunc}
              goBack={goBackFromSpam}
            />
          )}
          {isComplainModelOpen && (
            <ReportComplain
              closeModel={closeComplainModelFunc}
              goBack={goBackFromComplain}
            />
          )}
          {isShareModelOpen && <ShareModel closeModel={closeShareModelFunc} />}
        </ContainerFluid>
      ) : (
        <ContainerFluid>
          <HeaderHelmet>
            <meta
              name="title"
              content={lang === "en" ? metaTitle?.value : metaTitle?.value_ar}
            />
            <meta property="og:title"
              content={lang === "en" ? metaTitle?.value : metaTitle?.value_ar}
            />
            <meta
              name="description"
              content={
                lang === "en"
                  ? metaDescription?.value
                  : metaDescription?.value_ar
              }
            />
            <meta property="og:description"
              content={
                lang === "en"
                  ? metaDescription?.value
                  : metaDescription?.value_ar
              } />

            <title>
              {title && lang === "en"
                ? title?.value?.length > 100
                  ? `${title?.value?.substring(0, 100)}...`
                  : title?.value
                : title?.value_ar?.length > 100
                  ? `${title?.value_ar?.substring(0, 100)}...`
                  : title?.value_ar}
            </title>
          </HeaderHelmet>
          <div className="mt-8 overflow-hidden px-5 py-4">
            <div className="flex justify-between mb-4">
              <div className="w-full lg:w-9/12 h-full lg:mr-4 mx-auto">
                <H1 className="font-semibold text-2xl uppercase">
                  {getTranslatedValue(lang, title, "value")?.length > 100
                    ? `${getTranslatedValue(lang, title, "value")?.substring(
                      0,
                      100
                    )}...`
                    : getTranslatedValue(lang, title, "value")}
                </H1>
                <p className="font-normal text-[13px] text-tertiary">
                  {t("posted")} {TimeAgo(lang, createdAt)}
                </p>
              </div>
              <div className="w-full h-full lg:w-3/12">
                <H2 className="text-primary font-semibold text-2xl  text-right">
                  {price &&
                    ` ${t("aed")} ${lang === "en"
                      ? numberWithCommas(price?.value)
                      : numberWithCommas(price?.value_ar)
                    }`}
                </H2>
              </div>
            </div>



            <div className={`flex justify-between `}>
              <div className="w-full lg:w-9/12 h-full lg:mr-4 mx-auto">
                {ImagesArray?.length > 0 && (
                  <Carousel
                    className="border border-black"
                    adsImages={ImagesArray}
                  >
                    <div className={`${lang === "ar" ? "gap-2" : ""} flex`}>
                      <button
                        className={`flex items-center shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px] justify-center bg-white hover:bg-gray-500 rounded-md text-secondary hover:text-white py-1.5 font-semibold font-Montserrat text-sm px-4 mr-4 ${isLoggedIn && loggedUserID === userData.ID
                          ? "disabled disabled:cursor-not-allowed"
                          : ""
                          }`}
                        type="button"
                        onClick={
                          isLoggedIn && loggedUserID !== userData.ID
                            ? handleFavourite
                            : undefined
                        }
                        disabled={isLoggedIn && loggedUserID === userData.ID}
                      >
                        <FontAwesomeIcon
                          icon={isFavourite ? faSolidHeart : faRegularHeart}
                          className={`text-inherit w-6 text-sm ${lang === "en" ? "mr-[1px]" : "ml-[1px]"
                            }`}
                        />
                        {t("favorites")}
                      </button>

                      <button
                        type="button"
                        className="flex items-center shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px] justify-center bg-white hover:bg-gray-500 rounded-md hover:text-white text-secondary py-1.5 font-semibold font-Montserrat text-sm px-4"
                        onClick={openShareModelFunc}
                      >
                        <Share
                          className={`${lang === "en" ? "mr-[5px]" : "ml-[5px]"
                            } w-4 h-4 text-inherit cursor-pointer`}
                          stroke="text-inherit"
                        />
                        {t("share")}
                      </button>
                    </div>
                  </Carousel>
                )}

                {/*Item Overview*/}
                <div className="mb-6">
                  <H3 className="font-bold text-xl text-secondary mb-4">
                    {t("item_overview")}
                  </H3>
                  <div className="flex justify-between">
                    {adsCategory?.value === "Cars" &&
                      carsOverview?.map((items, index) => (
                        <div
                          className="w-48 flex flex-col rounded-md items-center justify-center px-4 py-2 mx-2  hover:shadow-[rgba(17,_17,_26,_0.1)_0px_0px_16px] shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px]"
                          key={index}
                        >
                          <p className="text-sm font-Montserrat font-semibold text-center mb-4">
                            {/* {getTranslatedValue(lang, items, "label")} */}
                            {items.label}
                          </p>
                          <div className="w-7 h-7 mb-2">
                            <img
                              src={items.iconSrc}
                              className="w-full h-full"
                              alt="Cars icons"
                            />
                          </div>
                          <p className=" text-sm font-Montserrat font-normal text-center mb-2">
                            {/* {getTranslatedValue(lang, items, "value")} */}
                            {items?.value}
                          </p>
                        </div>
                      ))}
                    {adsCategory?.value === "Heavy Vehicles" &&
                      heavyvehclesOverview?.map((items, index) => (
                        <div
                          className="w-48 flex flex-col rounded-md items-center justify-center px-4 py-2 mx-2  hover:shadow-[rgba(17,_17,_26,_0.1)_0px_0px_16px] shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px]"
                          key={index}
                        >
                          <p className="text-sm font-Montserrat font-semibold text-center mb-4">
                            {items.label}
                          </p>
                          <div className="w-7 h-7 mb-2">
                            <img
                              src={items.iconSrc}
                              className="w-full h-full"
                              alt="Heavy Vehicles icons"
                            />
                          </div>
                          <p className="text-sm font-Montserrat font-normal text-center mb-2">
                            {/* {getTranslatedValue(lang, items, "value")} */}

                            {items.value}
                          </p>
                        </div>
                      ))}
                    {adsCategory?.value === "Motorcycles" &&
                      motorcycleOverview?.map((items, index) => (
                        <div
                          className="w-48 flex flex-col rounded-md items-center justify-center px-4 py-2 mx-2  hover:shadow-[rgba(17,_17,_26,_0.1)_0px_0px_16px] shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px]"
                          key={index}
                        >
                          <p className="text-sm font-Montserrat font-semibold text-center mb-4">
                            {/* {items?.label} */}
                            {/* {getTranslatedValue(lang, items, "label")} */}
                            {items.label}
                          </p>
                          <div className="w-7 h-7 mb-2">
                            <img
                              src={items?.iconSrc}
                              className="w-full h-full"
                              alt="Motorcycles icons"
                            />
                          </div>
                          <p className="text-sm font-Montserrat font-normal text-center mb-2">
                            {/* {getTranslatedValue(lang, items, "value")} */}
                            {items?.value}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
                {/*Item Description*/}
                <div className="mb-6">
                  <H3 className="font-bold text-xl text-secondary mb-4">
                    {adsDescription && lang === "en"
                      ? adsDescription?.name
                      : adsDescription?.name_ar}
                  </H3>
                  <p className="text-secondary font-Montserrat font-normal text-base">
                    {/* {/ Display the text based on the state and the cutoff length /} */}
                    {showFullDescription
                      ? getTranslatedValue(lang, adsDescription, "value")
                      : `${getTranslatedValue(
                        lang,
                        adsDescription,
                        "value"
                      ).slice(0, cutoffLength)}${getTranslatedValue(lang, adsDescription, "value")
                        .length > cutoffLength
                        ? "..."
                        : ""
                      }`}
                  </p>
                  {/* {/ Show Read More button only if text is longer /} */}
                  {adsDescription?.value?.length > cutoffLength && (
                    <button
                      onClick={toggleDescription}
                      className="bg-primary  text-sm font-normal mt-2 px-4 py-1 text-white rounded-md"
                    >
                      {showFullDescription
                        ? t("hide_full_description")
                        : t("see_full_description")}
                    </button>
                  )}
                </div>

                {/*Additional Details*/}
                <div className="mb-6">
                  <H3 className="font-bold text-xl text-secondary mb-4">
                    {t("additional_details")}
                  </H3>
                  <AdsDetailsTable details={adsDetails} />
                </div>
                {/*Location*/}
                <div className="mb-6">
                  <H3 className="font-bold text-xl text-secondary mb-4">
                    {t("location")}
                  </H3>
                  {locationAddressState && (
                    <p className="flex items-center mb-6">
                      <FontAwesomeIcon
                        icon={faSolidLocationDot}
                        className={`w-4 h-4 text-inherit mr-1`}
                      />
                      <span className="text-sm font-normal font-Montserrat">
                        {locationAddressState}
                      </span>
                    </p>
                  )}

                  {locationCordinatesState?.length === 2 && (
                    <div className="m-2 w-[100%]">
                      <RenderGoogleMap coord={locationCordinatesState} />
                    </div>
                  )}
                  {/* <img src={map} className="mb-4 rounded-md" alt="Google map" /> */}
                  {isLoggedIn && loggedUserID !== userData.ID ? (
                    CanUserReport() ? (
                      <p className="font-normal text-base text-secondary mb-4">
                        {t("is_there_an_issue?")}{" "}
                        <span
                          className="text-primary cursor-pointer font-semibold"
                          onClick={openReportAdsModelFunc}
                        >
                          {t("report_this_ad")}
                        </span>
                      </p>
                    ) : (
                      <span className="text-primary cursor-pointer font-semibold">
                        {t("you_reported_this_ad")}
                      </span>
                    )
                  ) : (
                    ""
                  )}
                </div>
              </div>

              {/*Posted By*/}
              <div
                className={`w-full h-full lg:w-3/12 ${lang === "ar" ? "mr-4" : ""
                  } `}
              >
                <div className="border border-gray-300  p-4 rounded-md shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px]">
                  <div className="flex justify-between mb-4">
                    <div className="w-full">
                      <p className="font-normal text-sm font-Montserrat text-tertiary">
                        {t("posted_by")}
                      </p>
                      <p
                        className="text-secondary text-lg font-semibold font-Montserrat cursor-pointer"
                        onClick={() => navigate("/user-ads")}
                      >
                        {userData?.Name}
                      </p>
                      <p>{t("seller")}</p>
                    </div>

                    <img
                      className="w-14 h-14 rounded object-center cursor-pointer"
                      onClick={() => navigate("/user-ads")}
                      src={
                        userData?.ProfilePicture?.length > 0
                          ? userData?.ProfilePicture
                          : Avatar
                      }
                      alt="user"
                    />
                  </div>
                  {buttonsData?.map((items, index) => (
                    <button
                      className={`w-full flex items-center justify-center rounded-md font-medium text-lg py-2 mb-2 ${items?.className
                        } ${lang === "ar" ? "gap-2" : ""}`}
                      key={index}
                      onClick={items.onClick}
                      type="button"
                    >
                      {items?.text === "Chat" ||
                        (items?.text === "Chat With Seller" &&
                          reloadIsLoading) ? (
                        <Loader width={16} height={16} />
                      ) : (
                        <FontAwesomeIcon
                          icon={items?.iconSrc}
                          className={`w-6 h-6 text-sm text-inherit`}
                        />
                      )}

                      <span className="ml-2 font-Montserrat font-semibold text-sm">
                        {items?.text}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {similarAds?.length >= 4 && (
              <div className="mb-6">
                <H2 className="font-bold text-xl text-secondary font-Montserrat mb-4">
                  {t("similar_ads")}
                </H2>

                <Slider {...settingsNew}>
                  {similarAds?.map((ads) => (
                    <GridCard
                      className="my-1"
                      key={ads._id}
                      id={ads._id}
                      title={fetchSingleRecord(ads?.data, "title")}
                      pictures={fetchSingleRecord(ads?.data, "add pictures")}
                      year={fetchSingleRecord(ads?.data, "year")}
                      location={fetchSingleRecord(ads?.data, "emirates")}
                      kilometers={fetchSingleRecord(ads?.data, "kilometers")}
                      price={fetchSingleRecord(ads?.data, "price")}
                      link={fetchSingleRecord(ads?.data, "ad_link")}
                      time={TimeAgo(lang, ads?.created_at)}
                      dir={`${lang === "en" ? "ltr" : "rtl"}`}
                    />
                  ))}
                </Slider>
              </div>
            )}
          </div>
          <div className="flex flex-wrap justify-between items-center">
            <MessagePermission
              open={openModal}
              handleConfirmation={handleStartChatConfirmation}
              handleClose={handleCloseModal}
            />
          </div>
          {isPhoneModelOpen && (
            <ShowPhoneNumber
              closeModel={hidePhoneNumberModel}
              userData={userData}
            />
          )}
          {isReportModelOpen && (
            <ReportAds
              closeModel={closeReportAdsModelFunc}
              openSpamModelFunc={openSpamModelFunc}
              openComplainModelFunc={openComplainModelFunc}
            />
          )}
          {isSpamModelOpen && (
            <ReportSpam
              closeModel={closeSpamModelFunc}
              goBack={goBackFromSpam}
            />
          )}
          {isComplainModelOpen && (
            <ReportComplain
              closeModel={closeComplainModelFunc}
              goBack={goBackFromComplain}
            />
          )}
          {isShareModelOpen && <ShareModel closeModel={closeShareModelFunc} />}
        </ContainerFluid>
      )}
      <DeleteMessagePermission
        blockIds={blockIds}
        startChat={startChat}
        isOpen={isOpen}
        SetisOpen={SetisOpen}
        SetActionStatus={SetActionStatus}
        actionStatus={actionStatus}
      />
    </Fragment>
  );
};

export default ProductDetails;
