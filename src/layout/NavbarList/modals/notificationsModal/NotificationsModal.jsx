import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import dots from "../../../../assets/Icons/dots2.svg";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import "./notifications.css";
import NotificationImg from "../../../../assets/images/notificationsImg.svg";
import NoImage from "../../../../admin/assets/icons/noimage.svg";
import { clientBaseURL, clientEndPoints } from "../../../../api/constants";
import { HandleErrorMsg } from "@helper";
import { useDispatch, useSelector } from "react-redux";
import { chatNotificationNavigationAction } from "../../../../store/navigationOnNotificationSlice";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";
import { getTranslatedValueWithAr, TimeAgo } from "@helper";
import toast from "react-hot-toast";
import { Loader } from "@UI";

const NotificationsModel = ({ data, loading, hide }) => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();
  const dispatch = useDispatch();
  const [favData, setFavResult] = useState([]);
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const [deleteMesgLoader, setDeleteMesgLoader] = useState(false);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = (data) => {
    handleMarkAsReadNotification(data);

    setAnchorEl(null);
  };
  useEffect(() => {
    setFavResult(data);
  }, [data]);

  function GetImg(item) {
    return item.NotifyPhoto || NoImage;
  }

  const RemoveNotification = async (id) => {
    setDeleteMesgLoader(true);
    try {
      let result = await clientBaseURL.delete(
        `${clientEndPoints.deletenotification}/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (result?.status === 200) {
        HandleErrorMsg(200, result?.data?.message);
      }
    } catch (error) {
      HandleErrorMsg("", error);
    } finally {
      setAnchorEl(null);
      setDeleteMesgLoader(false);
    }
  };
  // goto notifaction page function is start from here
  const handleGotoNotifacationPageFun = (navbarNotificationData) => {
    if (navbarNotificationData?.RefType === "Chat") {
      hide();
      dispatch(
        chatNotificationNavigationAction({
          toId: navbarNotificationData?.CreatedBy,
          refId: navbarNotificationData?.RefId,
        })
      );
      navigate("/chats");
    }
    if (navbarNotificationData?.RefType === "Ad") {
      hide();

      navigate(`/ad/${navbarNotificationData?.RefId}`);
    }
  };
  // goto notifaction page function is start end here

  const handleMarkAsReadNotification = async (data) => {
    console.log("delete notification", data?.ID);
    setDeleteMesgLoader(true);

    const token = localStorage.getItem("token"); // Replace

    try {
      // if (notificationId) {
      const res = await clientBaseURL.patch(
        `${clientEndPoints.notificationMarkAsRead}/${data?.ID}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          // data: deleteMesg,
        }
      );
      if (res.status >= 200 && res.status < 300) {
        toast.success(res?.data?.message);
        // GetAllNotifications();
      }
      // }
    } catch (error) {
      HandleErrorMsg("", error);
    } finally {
      setDeleteMesgLoader(false);
    }
  };

  const handleMarkAllasReadNotification = async () => {
    setDeleteMesgLoader(true);

    // console.log("delete notification", data?.ID);

    const token = localStorage.getItem("token"); // Replace

    try {
      // if (notificationId) {
      const res = await clientBaseURL.patch(
        `${clientEndPoints.notificationMarkAsRead}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          // data: deleteMesg,
        }
      );
      if (res.status >= 200 && res.status < 300) {
        toast.success(res?.data?.message);
        // GetAllNotifications();
      }
      // }
    } catch (error) {
      HandleErrorMsg("", error);
    } finally {
      setDeleteMesgLoader(false);
    }
  };

  return (
    <div className="bg-[#ffffff]  text-black min-w-[300px] max-w-[500px]">
      <div className="px-[12px] py-[22px]">
        <div
          className="flex justify-between items-center mb-[47px] gap-20"
          dir={lang === "ar" ? "rtl" : "ltr"}
        >
          <span className="heading">{t("notifications")}</span>
          <span
            className="markRead cursor-pointer"
            onClick={handleMarkAllasReadNotification}
          >
            {!deleteMesgLoader ? (
              t("mark_all_as_read")
            ) : (
              <Loader width={14} height={14} />
            )}
          </span>
        </div>

        <div>
          {!loading ? (
            data?.length > 0 ? (
              data?.map((items, index) => (
                <div
                  className="flex items-center gap-[14px] mt-[20px] cursor-pointer "
                  key={index}
                  dir={lang === "ar" ? "rtl" : "ltr"}
                >
                  <div
                    // className="favItemLeft"
                    className=""
                    onClick={() => handleGotoNotifacationPageFun(items)}
                  >
                    <img
                      className="w-[50px] h-[50px]"
                      src={GetImg(items)}
                      alt="carss"
                    />
                  </div>

                  <div className="flex">
                    <div
                      className="w-[280px] flex flex-col "
                      onClick={() => handleGotoNotifacationPageFun(items)}
                    >
                      <div
                        className={`notItemRight_Top flex  ${
                          lang === "ar" ? "items-start" : "items-end"
                        }`}
                      >
                        <span
                          className={` flex 
                        `}
                        >
                          {/* ftyedgh */}
                          {getTranslatedValueWithAr(lang, items, "Subject")
                            .length > 25
                            ? getTranslatedValueWithAr(
                                lang,
                                items,
                                "Subject"
                              ).substring(0, 25) + "..."
                            : getTranslatedValueWithAr(lang, items, "Subject")}
                        </span>
                      </div>
                      <div
                        className={`${
                          lang === "ar" ? "items-start" : "items-end"
                        } notItemRight_Below`}
                      >
                        {/* detail */}
                        <span className="">
                          {getTranslatedValueWithAr(lang, items, "Body")
                            ?.length > 40
                            ? getTranslatedValueWithAr(
                                lang,
                                items,
                                "Body"
                              )?.substring(0, 40) + "..."
                            : getTranslatedValueWithAr(lang, items, "Body")}
                        </span>
                      </div>
                      <span
                        className={`${
                          lang === "ar" ? "items-start" : "items-end"
                        } flex notificatonTime `}
                      >
                        {TimeAgo(lang, items?.CreatedAt)}
                      </span>
                    </div>

                    <div className="m-0 ml-[auto] h-[fit-content]">
                      <img
                        src={dots}
                        alt="dots"
                        className="h-[fit-content] cursor-pointer"
                        onClick={handleClick}
                      />
                      <Menu
                        id="basic-menu"
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                        MenuListProps={{
                          "aria-labelledby": "basic-button",
                        }}
                      >
                        <MenuItem onClick={() => handleClose(items)}>
                          {!deleteMesgLoader ? (
                            t("mark_read")
                          ) : (
                            <Loader width={14} height={14} />
                          )}
                        </MenuItem>
                        <MenuItem onClick={() => RemoveNotification(items?.ID)}>
                          {!deleteMesgLoader ? (
                            t("remove_notification")
                          ) : (
                            <Loader width={14} height={14} />
                          )}
                        </MenuItem>
                      </Menu>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center mt-5 w-full flex justify-center items-center flex-col gap-4 h-[200px]">
                <img
                  src={NotificationImg}
                  alt="no data"
                  className="w-full h-full"
                />
                <span className="font-Montserrat font-[500] text-sm">
                  {t("no_notifications_yet")}
                </span>
              </div>
            )
          ) : (
            <div className="h-[200px] flex justify-center items-center">
              <Loader width="20" height="20" />
            </div>
          )}
        </div>
      </div>
      <div className="ModalBottomTextHead">
        <span
          className="ModalBottomText"
          onClick={() => {
            navigate("/notifications");
            hide();
          }}
        >
          {t("view_all_notification")}{" "}
        </span>
      </div>
    </div>
  );
};

export default NotificationsModel;
