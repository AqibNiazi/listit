import React, { useState, Fragment, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil } from "@fortawesome/free-solid-svg-icons";
import { EmailNotification, PushNotification, BasicSwitch } from "@UI";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserData } from "@store/loginSlice";
import { FCMTokenState, setFCMToken } from "@store/loginSlice";
import requestPermission from "@utilities/GetFCMToken";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
const Notifications = ({ label, value }) => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const userData = useSelector((state) => state?.login?.userData);
  const [notifications, setNotifications] = useState({
    emailNotify: userData?.EmailNotify,
    // mobileNotify: userData?.MobileNotify,
    mobileFcmNotify: userData?.MobileFcmNotify,
    webFcmNotify: userData?.WebFcmNotify,
  });
  const [sendData, setSendData] = useState(false);
  const FCToken = useSelector(FCMTokenState);

  const handleChange = async (event) => {
    if (Notification.permission !== "granted") {
      console.log("in");
      await GetFCMPermission();
    }
    if (Notification.permission !== "granted") {
      dispatch(setFCMToken(null));

      return;
    }

    setSendData(true);
    setNotifications({
      ...notifications,
      [event.target.name]: event.target.checked,
    });
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (Notification.permission === "granted") {
        setNotifications({
          ...notifications,
          webFcmNotify: true,
        });
      }
      if (Notification.permission !== "granted") {
        setNotifications({
          ...notifications,
          webFcmNotify: false,
        });
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    updateNotificationPreference();
  }, [notifications]);

  // useEffect(() => {
  //   GetFCMPermission();
  // }, [notifications]);
  const GetFCMPermission = async () => {
    if (!FCToken) {
      let FCMToken = await requestPermission();
      dispatch(setFCMToken(FCMToken));
    }
  };

  const updateNotificationPreference = async () => {
    if (!sendData) return;
    try {
      const token = localStorage.getItem("token");
      const response = await clientBaseURL.patch(
        clientEndPoints.updateProfile,
        {
          emailNotify: notifications.emailNotify,
          // mobileNotify: notifications.mobileNotify,
          mobileFcmNotify: notifications.mobileFcmNotify,
          webFcmNotify: notifications.webFcmNotify,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.status >= 200 && response.status < 300) {
        dispatch(fetchUserData());
        toast.success(response?.data?.message);
        setIsOpen(false);
      }
    } catch (error) {
      if (error?.response) {
        toast.error(
          error?.response?.data?.error || error?.response?.data?.message
        );
      }
    } finally {
      setSendData(false);
    }
  };

  return (
    <Fragment>
      <li
        className={`${
          isOpen === true ? "mb-0" : "mb-4"
        } flex justify-between items-center px-4 py-2 bg-lightGray rounded`}
      >
        <div className="font-semibold">
          {label}: <span className="font-normal ml-2">{value}</span>
        </div>
        <button
          className="bg-white px-2 py-1 rounded outline-none focus:outline-none"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
        >
          <FontAwesomeIcon
            icon={faPencil}
            className={`text-primary ${lang === "en" ? "md:pr-2" : "md:pl-2"}`}
          />
          <span className="hidden md:inline-block"> {t("edit")}</span>
        </button>
      </li>
      {isOpen && (
        <div
          className={`${
            isOpen === true ? "mb-4" : "mb-0"
          }  transition-all duration-500 ease-in-out opacity-100 transform scale-100 border border-t-0 border-gray-700  rounded-b-md`}
        >
          <div className="flex justify-between items-center border-b border-secondary py-4 mx-4">
            <div className="flex items-center ">
              <EmailNotification className="w-8 h-8" />
              <span className="ml-1">{t("email")}</span>
            </div>
            <BasicSwitch
              checked={notifications.emailNotify}
              onChange={handleChange}
              name="emailNotify"
            />
          </div>
          {/* <div className="flex justify-between items-center border-b border-secondary py-4 mx-4">
            <div className="flex items-center ">
              <EmailNotification className="w-8 h-8" />{" "}
              <span className="ml-1">SMS</span>
            </div>
            <BasicSwitch
              checked={notifications.mobileNotify}
              onChange={handleChange}
              name="mobileNotify"
            />
          </div> */}
          <div className="flex justify-between items-center border-b border-secondary py-4 mx-4">
            <div className="flex items-center ">
              <PushNotification className="w-8 h-8" />
              <span className="ml-1">{t("in_app")}</span>
            </div>
            <BasicSwitch
              checked={notifications.mobileFcmNotify}
              onChange={handleChange}
              name="mobileFcmNotify"
            />
          </div>
          <div className="flex justify-between items-center py-4 mx-4">
            <div className="flex items-center ">
              <PushNotification className="w-8 h-8" />
              <span className="ml-1">{t("web")}</span>
            </div>
            <BasicSwitch
              checked={notifications.webFcmNotify}
              onChange={handleChange}
              name="webFcmNotify"
            />
          </div>
        </div>
      )}
    </Fragment>
  );
};

export default Notifications;
