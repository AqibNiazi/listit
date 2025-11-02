import React, { useEffect, useState } from "react";
import AppRoutes from "./routes";
import { useDispatch, useSelector } from "react-redux";
import { Toaster } from "react-hot-toast";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { ConfigProvider } from "antd";
import { register } from "./utilities/registerServiceWorker";
import { onMessage } from "firebase/messaging";
import { messaging } from "./utilities";
import { notification } from "antd";
import { LoadScript } from "@react-google-maps/api";
import { googleMapApiKey } from "@api/config";
import { useNavigate } from "react-router-dom";
import requestPermission from "@utilities/GetFCMToken";
import { chatNotificationNavigationAction } from "./store/navigationOnNotificationSlice";
import {
  ChangeLanguage,
  languageState,
  SetTranslation,
  TranslationDatastate,
} from "./store/translationSlice";
import { clientBaseURL, clientEndPoints } from "./api/constants";
import { FCMTokenState, setFCMToken } from "./store/loginSlice";
import { setNavbarData } from "./store/navbarDataSlice";

const libraries = ["places"];

const App = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [api, contextHolder] = notification.useNotification();
  const [showNotification, setShowNotfication] = useState(false);
  const [notificationPayload, setNotificationPayload] = useState(null);
  const TranslationData = useSelector(TranslationDatastate);
  const [translationLoadidng, setTranslationLoading] = useState(false);
  const lang = useSelector(languageState);
  const FCToken = useSelector(FCMTokenState);
  const openNotification = () => {
    api.open({
      message: notificationPayload?.notification?.title,
      description: notificationPayload?.notification?.body,
      duration: 120,
      onClick: openNotificationClick,
    });
    GetModalsData();
  };
  register();
  onMessage(messaging, (payload) => {
    setShowNotfication(true);
    setNotificationPayload(payload);
  });

  useEffect(() => {
    if (showNotification && notificationPayload) {
      openNotification();
    }
    setShowNotfication(false);
  }, [showNotification]);

  const openNotificationClick = () => {
    if (notificationPayload?.data?.type == "chat") {
      dispatch(
        chatNotificationNavigationAction({
          toId: notificationPayload?.data?.toId,
          refId: notificationPayload?.data?.refId,
        })
      );
      navigate("/chats");
    }
  };
  useEffect(() => {
    let tempLang = localStorage.getItem("language");
    if (tempLang) {
      dispatch(ChangeLanguage(tempLang));
    } else {
      dispatch(ChangeLanguage("en"));
      localStorage.setItem("language", "en");
    }

    // if (TranslationData) {
    //   return;
    // } else {
    GetTranslation();
    // }
  }, []);

  const GetTranslation = async () => {
    setTranslationLoading(true);
    try {
      let result = await clientBaseURL.get(
        clientEndPoints.getLanguageTranslation
      );
      if (result?.status === 200) {
        dispatch(SetTranslation(result?.data?.data));
      }
    } catch (error) {
      dispatch(SetTranslation(null));
    } finally {
      setTranslationLoading(false);
    }
  };
  // if (translationLoadidng) {
  //   return <div>Loading translation...</div>;
  // }
  useEffect(() => {
    console.log("translation", TranslationData);
  }, [TranslationData]);
  useEffect(() => {
    GetFCMPermission();
  }, []);
  const GetFCMPermission = async () => {
    let FCMToken = await requestPermission();
    dispatch(setFCMToken(FCMToken));
  };
  useEffect(() => {
    if (!FCToken) {
      GetFCMPermission();
    }
  }, [FCToken]);

  async function GetModalsData() {
    const token = localStorage.getItem("token");
    try {
      const result = await clientBaseURL.get(clientEndPoints.getNavbarData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (result.status === 200) {
        dispatch(setNavbarData(result?.data?.data));
      }
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <>
      {contextHolder}
      <ConfigProvider
        theme={{
          token: {
            // Seed Token
            fontFamily:
              lang === "en" ? "Montserrat, sans-serif" : "Tajawal ,sans-serif", // Specify Montserrat font
            colorPrimary: "#a2b615",
            borderRadius: 2,

            // Alias Token
            // colorBgContainer: "#A2B61533",
          },
          components: {
            Collapse: {
              /* here is your component tokens */
              headerPadding: "24px 20px",
              headerBg: "#F8F8F8",
              fontSize: "16px",
              contentPadding: "0px",
              contentBg: "#F8F8F8",
            },
          },
        }}
      >
        <LoadScript
          googleMapsApiKey={googleMapApiKey}
          libraries={libraries}
          language={lang}
        >
          <GoogleOAuthProvider clientId="996099906631-ec206k0gv4dlfl51r7807id46i13oo9m.apps.googleusercontent.com">
            <Toaster />
            <AppRoutes />
          </GoogleOAuthProvider>
        </LoadScript>
      </ConfigProvider>
    </>
  );
};

export default App;
