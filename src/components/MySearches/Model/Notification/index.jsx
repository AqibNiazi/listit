import React, { useState, useEffect } from "react";
import { FontAwesomeIcon, faBell } from "@Asset"; // Import FontAwesomeIcon as per your project setup
import {
  Card,
  H2,
  EmailNotification,
  PushNotification,
  BasicSwitch,
  Button,
} from "@UI";
import toast from "react-hot-toast";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import { getTranslatedValueWithAr } from "@helper";
import { languageState } from "@store/translationSlice";
import { useSelector } from "react-redux";

import useTranslate from "@hooks/useTranslate";
const NotificationModel = ({ closeModel, selectedItem }) => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();
  console.log("Selected Item", selectedItem);
  const [sendData, setSendData] = useState(false);
  const [notifications, setNotifications] = useState({
    NotifyEmail: selectedItem?.NotifyEmail || false,
    NotifyMobile: selectedItem?.NotifyMobile || false,
  });

  const handleChange = (event) => {
    setNotifications({
      ...notifications,
      [event.target.name]: event.target.checked,
    });
  };

  useEffect(() => {
    updateSavedSearch();
  }, [sendData]);

  const updateSavedSearch = async () => {
    if (!sendData) return;
    try {
      const token = localStorage.getItem("token");
      const response = await clientBaseURL.put(
        `${clientEndPoints.updateSearch}/${selectedItem?.Id}`,
        {
          NotifyEmail: notifications.NotifyEmail,
          NotifyMobile: notifications.NotifyMobile,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.status >= 200 && response.status < 300) {
        toast.success(response?.data?.message);
        closeModel();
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
    <Card className="mx-4 lg:max-w-xl rounded-md p-4" closeModel={closeModel}>
      <div className="flex justify-between border-b-2 border-grayish pb-4 mb-6">
        <div className="flex items-center">
          <FontAwesomeIcon icon={faBell} className="w-5 h-5" />
          <div className="flex flex-col ml-2">
            <H2 className="font-bold text-lg sm:text-2xl">
              {t("enable_notifications")}
            </H2>
            <p className="text-xs sm:text-sm font-normal font-Montserrat">
              {t("get_notified_when_ads_match_your_search")}
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row xs:justify-between p-4 border border-tertiary rounded mb-6">
        <div className="flex flex-col justify-between">
          {/*Add Bread crumbs here */}
          <p className="font-normal text-secondary text-xs xs:text-sm font-Montserrat">
            {t("motors_cars")}
          </p>
          <p className="font-bold text-sm xs:text-lg font-Montserrat text-secondary">
            {t("my_cars_search")} (30586)
          </p>
        </div>
        <div className="flex gap-3 ">
          <div className="relative w-20 border-2 z-20 border-white">
            <img
              src="https://images.pexels.com/photos/3874337/pexels-photo-3874337.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              className="w-full rounded"
              alt="ads"
            />
          </div>
          <div className="relative w-20 border-2 z-10 border-white">
            <img
              src="https://images.pexels.com/photos/3874337/pexels-photo-3874337.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              className="w-full rounded"
              alt="ads"
            />
          </div>
          <div className="relative w-20 border-2 z-0  border-white">
            <img
              src="https://images.pexels.com/photos/3874337/pexels-photo-3874337.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              className="w-full rounded"
              alt="ads"
            />
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center  border-b border-tertiary pb-4 mb-6">
        <div className="flex items-center">
          <EmailNotification className="w-10 h-10" />
          <div className="flex flex-col pl-2">
            <p className="font-normal text-secondary text-sm xs:text-lg font-Montserrat">
              {t("email")}
            </p>
            <p className="font-normal text-[10px] xs:text-sm font-Montserrat text-secondary">
              {t("receive_emails_with_new_ads_that_match")}
            </p>
          </div>
        </div>
        <BasicSwitch
          checked={notifications.NotifyEmail}
          onChange={handleChange}
          name="NotifyEmail"
        />
      </div>
      <div className="flex justify-between items-center  border-b border-tertiary pb-4 mb-6">
        <div className="flex items-center">
          <PushNotification className="w-10 h-10" />
          <div className="flex flex-col pl-2">
            <p className="font-normal text-secondary text-sm xs:text-lg font-Montserrat">
              {t("push")}
            </p>
            <p className="font-normal text-[10px] xs:text-sm font-Montserrat text-secondary">
              {t("get_notifications_on_your_phone_with_the_new_ads")}
            </p>
          </div>
        </div>
        <BasicSwitch
          checked={notifications.NotifyMobile}
          onChange={handleChange}
          name="NotifyMobile"
        />
      </div>
      <div
        className="flex justify-end pb-2"
        dir={lang === "ar" ? "ltr" : "rtl"}
      >
        <Button
          className="ml-2 font-semibold max-w-max text-sm xs:text-lg px-4 py-1 border border-secondary font-Montserrat rounded"
          onClick={closeModel}
        >
          {t("cancel")}
        </Button>
        <Button
          className="font-semibold max-w-max text-sm xs:text-lg px-4 py-1 border border-primary bg-primary text-white rounded ml-2"
          type="button"
          onClick={() => setSendData(true)}
        >
          {t("update_notifications")}
        </Button>
      </div>
    </Card>
  );
};

export default NotificationModel;
