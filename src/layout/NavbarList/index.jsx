import { FontAwesomeIcon } from "@Asset"; // Import FontAwesomeIcon as per your project setup
import FavouritesModal from "./modals/favModal";
import { useEffect, useState } from "react";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import MyAdsModal from "./modals/myAdsModal/MyAdsModal";
import NotificationsModel from "./modals/notificationsModal/NotificationsModal";
import { isLogedInState } from "@store/loginSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import MySearchesModal from "./modals/mySearchesModel";
import { Popover } from "antd";
import { openLoginModel } from "@store/modelSlice";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
import { navbarDataState, setNavbarData } from "@store/navbarDataSlice";
import { Badge } from "antd";

const NavbarList = ({ items }) => {
  const lang = useSelector(languageState);
  const { t } = useTranslate();

  const [modalData2, setModalData] = useState(null);
  const modalData = useSelector(navbarDataState);
  const [loading, setLoading] = useState(false);
  const isLogedIn = useSelector(isLogedInState);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  // const [isVisible, setIsVisible] = useState(false);

  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);

  const [open3, setOpen3] = useState(false);
  const [open4, setOpen4] = useState(false);

  const hide = () => {
    setOpen1(false);
    setOpen2(false);
    setOpen3(false);
    setOpen4(false);
  };
  const handleOpenChange = (item, e) => {
    if (!isLogedIn) {
      dispatch(openLoginModel());
      return;
    }
    if (item?.text === t("my_ads")) {
      setOpen1(e);
    } else if (item?.text === t("notifications")) {
      setOpen2(e);
    } else if (item?.text === t("favorites")) {
      setOpen3(e);
    } else if (item?.text === t("my_searches")) {
      return setOpen4(e);
    }
  };

  const GetOpen = (item) => {
    if (item?.text === t("my_ads")) {
      return open1;
    } else if (item?.text === t("notifications")) {
      return open2;
    } else if (item?.text === t("favorites")) {
      return open3;
    } else if (item?.text === t("my_searches")) {
      return open4;
    }
  };

  useEffect(() => {
    GetModalsData();
  }, [isLogedIn]);
  async function GetModalsData() {
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const result = await clientBaseURL.get(clientEndPoints.getNavbarData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (result.status === 200) {
        setModalData(result?.data?.data);
        dispatch(setNavbarData(result?.data?.data));
      }
    } catch (error) {
      console.log("Error in Navabr list", error);
    } finally {
      setLoading(false);
    }
  }
  function HandleNavigation(items) {
    if (!isLogedIn) {
      dispatch(openLoginModel());
      return;
    }
    GetModalsData();
    if (
      items?.text === t("my_ads") ||
      items?.text === t("notifications") ||
      items?.text === t("favorites") ||
      items?.text === t("my_searches")
    ) {
      return;
    } else {
      navigate(items?.link);
    }
  }
  function GetContent(text) {
    if (text === t("my_ads")) {
      return (
        <MyAdsModal data={modalData?.my_ads} loading={loading} hide={hide} />
      );
    } else if (text === t("notifications")) {
      return (
        <NotificationsModel
          data={modalData?.notifications}
          loading={loading}
          hide={hide}
        />
      );
    } else if (text === t("favorites")) {
      return (
        <FavouritesModal
          data={modalData?.favorites}
          loading={loading}
          hide={hide}
        />
      );
    } else if (text === t("my_searches")) {
      return (
        <MySearchesModal
          data={modalData?.my_searches}
          loading={loading}
          hide={hide}
        />
      );
    }
  }
  // const handleVisibleChange = (visible) => {
  //   if (visible) {
  //     GetModalsData();
  //   }
  //   setIsVisible(visible);
  // };

  const GetNotficationNumber = (text, icon) => {
    if (text === t("notifications")) {
      return (
        <Badge
          count={modalData?.unread_counts?.notifications || 0}
          overflowCount={99}
          offset={lang === "en" ? [-18, -6] : [8, 1]}
          style={{ direction: "ltr" }}
        >
          <FontAwesomeIcon icon={icon} className="text-lg" />
        </Badge>
      );
    } else if (text === t("chats")) {
      return (
        <Badge
          count={modalData?.unread_counts?.chats || 0}
          overflowCount={99}
          offset={lang === "en" ? [-18, -6] : [8, 1]}
          style={{ direction: "ltr" }}
        >
          <FontAwesomeIcon icon={icon} className="text-lg" />
        </Badge>
      );
    } else {
      return <FontAwesomeIcon icon={icon} className="text-lg" />;
    }
  };
  return (
    <ul className="flex flex-col font-medium md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row  md:mt-0 md:border-0 md:bg-white text-sm">
      {items?.map((item, index) => (
        <Popover
          placement={`${lang === "en" ? "bottomLeft" : "bottomRight"}`}
          content={GetContent(item.text)}
          trigger="click"
          open={GetOpen(item)}
          key={index}
          onOpenChange={(e) => handleOpenChange(item, e)}
        >
          <li key={item?.text}>
            <div
              className="flex md:flex-col xl:flex-row py-2 px-2 lg:px-3 xl:px-4 justify-center items-center font-semibold font-Montserrat  text-secondary hover:text-primary relative cursor-pointer"
              // onMouseLeave={CloseNavModal}
              onClick={() => {
                HandleNavigation(item);
              }}
            >
              <div>{GetNotficationNumber(item?.text, item.icon)}</div>

              <span className="text-sm mx-1">{item.text}</span>
            </div>
          </li>
        </Popover>
      ))}
    </ul>
  );
};

export default NavbarList;
