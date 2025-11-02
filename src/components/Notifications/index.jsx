import React, { useState, useEffect } from "react";
import { FontAwesomeIcon, faEllipsis, emptyNotifications } from "@Asset";
import {
  ContainerFluid,
  Container,
  H1,
  PositionedMenu,
  HeaderHelmet,
  H2,
} from "@UI";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import DisplayAlert from "../../admin/utilities/Generaic functions/DisplayAlert";
import moment from "moment";

import NoImage from "../../admin/assets/icons/noimage.svg";
import ProfileHeader from "../Settings/UI/ProfileHeader";
import { useNavigate } from "react-router-dom";
import { chatNotificationNavigationAction } from "../../store/navigationOnNotificationSlice";
import { useDispatch, useSelector } from "react-redux";
import useTranslate from "@hooks/useTranslate";
import { getTranslatedValueWithAr, TimeAgo } from "@helper";
import { languageState } from "@store/translationSlice";
import "moment/locale/ar";
import toast from "react-hot-toast";
import { HandleErrorMsg } from "@helper";

const Notifications = () => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 767);
  const [notifications, setNotifications] = useState([]);
  const [notificationId, setNotificationId] = useState();

  // useEffect(() => {
  //   console.log("hello notification ", notificationId);
  // }, [notificationId]);

  const menuItems = [
    {
      label: t("mark_read"),
      onClick: () => handleMarkAsReadNotification(notificationId),
    },
    {
      label: t("remove_notification"),
      onClick: () => handleDeleteNotification(notificationId),
    },
    // Add more items as needed
  ];
  useEffect(() => {
    GetAllNotifications();
  }, []);

  const handleMarkAsReadNotification = async (data) => {
    console.log("delete notification", data?.ID);

    const token = localStorage.getItem("token"); // Replace

    try {
      if (notificationId) {
        const res = await clientBaseURL.patch(
          `${clientEndPoints.notificationMarkAsRead}/${data?.ID}`, {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (res.status >= 200 && res.status < 300) {
          toast.success(res?.data?.message);
          // GetAllNotifications();
        }
      }
    } catch (error) {
      HandleErrorMsg("", error);
    }
    // finally {
    //   setDeleteMesgLoader(false);
    // }
  };

  const handleDeleteNotification = async (data) => {
    console.log("delete notification", data?.ID);

    const token = localStorage.getItem("token"); // Replace

    try {
      if (notificationId) {
        const res = await clientBaseURL.delete(
          `${clientEndPoints.deletenotification}/${data?.ID}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            // data: deleteMesg,
          }
        );
        if (res.status >= 200 && res.status < 300) {
          toast.success(res?.data?.message);
          GetAllNotifications();
        }
      }
    } catch (error) {
      HandleErrorMsg("", error);
    }
    // finally {
    //   setDeleteMesgLoader(false);
    // }
  };
  async function GetAllNotifications() {
    let token = localStorage.getItem("token");
    try {
      let result = await clientBaseURL.get(
        clientEndPoints.allNotificationsendpoint,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setNotifications(result?.data?.data || []);
    } catch (error) {
      DisplayAlert("", error);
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
  // goto notifaction page function is start from here
  const handleGotoNotifacationPageFun = (navbarNotificationData) => {
    console.log("navbardata", navbarNotificationData);
    if (navbarNotificationData?.RefType == "Chat") {
      dispatch(
        chatNotificationNavigationAction({
          toId: navbarNotificationData?.CreatedBy,
          refId: navbarNotificationData?.RefId,
        })
      );
      navigate("/chats");
    }
    if (navbarNotificationData?.RefType == "Ad") {
      navigate(`/ad/${navbarNotificationData?.RefId}`);
    }
  };

  // goto notifaction page function is start end here

  // const RemoveNotification = async (id) => {
  //   try {
  //     let result = await clientBaseURL.delete(
  //       `${clientEndPoints.deletenotification}/${id}`,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${localStorage.getItem("token")}`,
  //         },
  //       }
  //     );
  //     if (result?.status === 200) {
  //       HandleErrorMsg(200, result?.data?.message);
  //     }
  //   } catch (error) {
  //     HandleErrorMsg("", error);
  //   } finally {
  //     setAnchorEl(null);
  //   }
  // };
  return (
    <>
      {isMobile ? (
        <ContainerFluid className="my-4">
          <HeaderHelmet>
            <meta name="title" content="" />
            <meta name="description" content="" />
            <meta name="keywords" content="" />
            <title>Lisit | Notifications</title>
          </HeaderHelmet>
          <div className="my-6">
            <H1 className="font-bold text-xl ml-5">{t("notifications")}</H1>
          </div>
          <Container>
            {notifications?.length > 0 ? (
              notifications?.map((items, index) => (
                <div
                  className="flex justify-between items-start hover:bg-gray-100 p-4 mb-4 "
                  key={index}
                >
                  <div
                    className="flex cursor-pointer"
                    onClick={() => handleGotoNotifacationPageFun(items)}
                  >
                    <div>
                      <img
                        src={items?.NotifyPhoto || NoImage}
                        className="w-[50px] h-[50px]  rounded "
                        alt="ads"
                      />
                    </div>
                    <div
                      className={`${
                        lang === "ar" ? "mr-2" : ""
                      } flex flex-col justify-around xs:justify-evenly ml-2`}
                    >
                      <div>
                        <p
                          className={`${
                            lang === "ar" ? "text-right" : ""
                          }  font-Montserrat font-semibold text-[10px] xs:text-[12px] sm:text-[14px]`}
                        >
                          {getTranslatedValueWithAr(lang, items, "Subject")
                            .length > 20
                            ? getTranslatedValueWithAr(
                                lang,
                                items,
                                "Subject"
                              ).substring(0, 20) + "..."
                            : getTranslatedValueWithAr(lang, items, "Subject")}
                        </p>

                        <p
                          className={` ${
                            lang === "ar" && "pr-2"
                          } text-[10px] xs:text-[12px] sm:text-sm font-normal`}
                        >
                          {getTranslatedValueWithAr(lang, items, "Body")
                            .length > 20
                            ? getTranslatedValueWithAr(
                                lang,
                                items,
                                "Body"
                              ).substring(0, 20) + "..."
                            : getTranslatedValueWithAr(lang, items, "Body")}
                        </p>
                      </div>
                      <p className="font-semibold  text-[10px] xs:text-[12px] xs:text-xs">
                        {TimeAgo(lang, items?.CreatedAt)}
                      </p>
                    </div>
                  </div>
                  <div className="" onClick={() => setNotificationId(items)}>
                    <PositionedMenu
                      buttonContent={
                        <FontAwesomeIcon
                          icon={faEllipsis}
                          className="w-4 h-4"
                        />
                      }
                      items={menuItems}
                    />
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col justify-center items-center h-[60vh]">
                <div className="mb-6 max-w-lg h-64">
                  <img
                    src={emptyNotifications}
                    alt="no searches"
                    className="w-full h-full"
                  />
                </div>
                <H2 className="font-semibold  font-Montserrat text-secondary text-xl">
                  {t("no_notifications...yet!")}
                </H2>
                <p className="font-Montserrat font-normal text-lg mb-4">
                  {t("view_ad_recommendations_and_news_by_listit,etc..")}
                </p>
              </div>
            )}
          </Container>
        </ContainerFluid>
      ) : (
        <ContainerFluid className="my-4">
          <ProfileHeader
            heading={t("notifications")}
            detail={t("notifications_header")}
          />
          <HeaderHelmet>
            <meta name="title" content="" />
            <meta name="description" content="" />
            <meta name="keywords" content="" />
            <title>Lisit Notifications</title>
          </HeaderHelmet>

          <Container>
            {notifications?.length > 0 ? (
              notifications?.map((items, index) => (
                <div
                  className="flex justify-between items-start hover:bg-gray-100 p-4 mb-4"
                  key={index}
                >
                  <div
                    className="flex cursor-pointer"
                    onClick={() => handleGotoNotifacationPageFun(items)}
                  >
                    <div className="">
                      <img
                        src={items?.NotifyPhoto || NoImage}
                        className="w-[70px] h-[70px] rounded"
                        alt="ads"
                      />
                    </div>
                    <div
                      className={`${
                        lang === "ar" ? "mr-2" : ""
                      } flex flex-col justify-evenly ml-2`}
                    >
                      <div>
                        <p
                          className={`${lang === "ar" ? "text-right" : ""}  ${
                            lang === "ar" && "pr-2"
                          } font-Montserrat font-semibold text-[16px]`}
                          dir={lang === "ar" ? "rtl" : ""}
                        >
                          {/* {getTranslatedValueWithAr(lang, items, "Subject")
                            .length > 26
                            ? getTranslatedValueWithAr(
                                lang,
                                items,
                                "Subject"
                              ).substring(0, 26) + "..."
                            : */}
                          {getTranslatedValueWithAr(lang, items, "Subject")}
                        </p>
                        <p
                          className={` ${
                            lang === "ar" && "pr-2"
                          } text-sm font-normal`}
                        >
                          {getTranslatedValueWithAr(lang, items, "Body")
                            .length > 35
                            ? getTranslatedValueWithAr(
                                lang,
                                items,
                                "Body"
                              ).substring(0, 35) + "..."
                            : getTranslatedValueWithAr(lang, items, "Body")}
                        </p>
                      </div>
                      <p
                        className={`${
                          lang === "ar" && "pr-2"
                        } font-semibold text-xs`}
                      >
                        {TimeAgo(lang, items?.CreatedAt)}
                      </p>
                    </div>
                  </div>
                  <div onClick={() => setNotificationId(items)}>
                    <PositionedMenu
                      buttonContent={
                        <FontAwesomeIcon
                          icon={faEllipsis}
                          className="w-4 h-4"
                        />
                      }
                      items={menuItems}
                    />
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col justify-center items-center h-[60vh]">
                <div className="mb-6 max-w-lg h-64">
                  <img
                    src={emptyNotifications}
                    alt="no searches"
                    className="w-full h-full"
                  />
                </div>
                <H2 className="font-semibold  font-Montserrat text-secondary text-xl">
                  {t("no_notifications...yet!")}
                </H2>
                <p className="font-Montserrat font-normal text-lg mb-4">
                  {t("view_ad_recommendations_and_news_by_listit,etc..")}
                </p>
              </div>
            )}
          </Container>
        </ContainerFluid>
      )}
    </>
  );
};

export default Notifications;
