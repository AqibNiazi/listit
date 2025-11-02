import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FontAwesomeIcon,
  faAngleDown,
  faAngleUp,
  Avatar,
  mysearch,
  settings,
  profile,
  logout,
  myAds,
  chats,
  favourits,
} from "@Asset";
import { languageState } from "@store/translationSlice";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserData } from "@store/loginSlice";
import useTranslate from "@hooks/useTranslate"; //(import hook)
import { LazyLoadImage } from "react-lazy-load-image-component";

const UserProfile = ({ onLogout }) => {
  const { t } = useTranslate();
  const language = useSelector(languageState);
  const dispatch = useDispatch();
  const userData = useSelector((state) => state?.login?.userData);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const menuItems = [
    {
      to: "/my-profile",
      icon: profile,
      text: t("my_profile"),
      onClick: () => setIsOpen(false),
    },
    {
      to: "/my-ads",
      icon: myAds,
      text: t("my_ads"),
      onClick: () => setIsOpen(false),
    },
    {
      to: "/my-favourites",
      icon: favourits,
      text: t("favourites"),
      onClick: () => setIsOpen(false),
    },
    {
      to: "my-searches",
      icon: mysearch,
      text: t("my_searches"),
      onClick: () => setIsOpen(false),
    },
    {
      to: "/account-settings",
      icon: settings,
      text: t("account_settings"),
      onClick: () => setIsOpen(false),
    },
    {
      to: "/chats",
      icon: chats,
      text: t("chats"),
      onClick: () => setIsOpen(false),
    },
    {
      icon: logout,
      text: t("logout"),
      onClick: onLogout,
    },
  ];

  useEffect(() => {
    dispatch(fetchUserData());
  }, [dispatch]);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleFocusChange = (event) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.relatedTarget)
    ) {
      setIsOpen(false);
    }
  };

  return (
    <div className="relative">
      <button
        id="dropdownAvatarNameButton"
        data-dropdown-toggle="dropdownAvatarName"
        className={`flex items-center text-sm pe-1 font-medium rounded-full hover:text-primary`}
        type="button"
        onClick={toggleDropdown}
        onBlur={handleFocusChange}
      >
        <span className="sr-only">Open user menu</span>
        <LazyLoadImage
          className="w-10 h-10 m-1 rounded-full"
          src={
            userData && userData?.ProfilePicture?.length > 0
              ? userData?.ProfilePicture
              : Avatar
          }
          alt="user avatar"
        />
        {userData?.Name?.length > 10
          ? `${userData?.Name?.substring(0, 10)}`
          : userData?.Name}
        <FontAwesomeIcon
          icon={isOpen ? faAngleUp : faAngleDown}
          className={`${
            language === "en" ? "pl-1" : "pr-1"
          } w-4 h-4 text-inherit`}
        />
      </button>
      {/* Dropdown menu */}
      {isOpen && (
        <div
          id="dropdownAvatarName"
          className="absolute mt-2 top-full left-0 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-md shadow-gray-300 w-48"
          ref={dropdownRef}
        >
          <ul
            className="text-sm text-black"
            aria-labelledby="dropdownInformdropdownAvatarNameButtonationButton"
          >
            {menuItems.map((menuItem, index) => (
              <li
                key={index}
                className="border-b  font-Montserrat font-normal border-gray-300"
              >
                <Link
                  to={menuItem.to}
                  className="flex justify-start items-center p-2"
                  onClick={() => {
                    setIsOpen(false);
                    if (menuItem.onClick) {
                      menuItem.onClick();
                    }
                  }}
                >
                  <LazyLoadImage src={menuItem.icon} alt={menuItem.text} />
                  <span className={`${language === "en" ? "pl-2" : "pr-2"}`}>
                    {menuItem.text}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
