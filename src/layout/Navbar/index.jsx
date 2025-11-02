import React, { useEffect, useState } from "react";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import { Link } from "react-router-dom";
import { Button, Popover } from "antd";
import toast from "react-hot-toast";
import "./navbar.css";
import { fetchCategory } from "@store/categorySlice";
import {
  Logo,
  VerificationModel,
  VerifiedModel,
  SafetyModel,
  ResendPasswordForm,
  ResendPasswordModel,
  VerifyNumberModel,
  NumberVerified,
  ResendOTP,
  OTPInputForm,
  EmailLogin,
  ForgetPassword,
  Login,
  Signup,
} from "@UI";

import {
  faHome,
  faMagnifyingGlass,
  faPlusCircle,
  faUser,
} from "@fortawesome/free-solid-svg-icons";

import { useNavigate, useLocation } from "react-router-dom";
import NavbarList from "../NavbarList";
import {
  FontAwesomeIcon,
  faBell,
  faHeart,
  faComment,
  faTableList,
  faSearch,
  faAngleLeft,
} from "@Asset";
import { useSelector, useDispatch } from "react-redux";
import {
  openLoginModel,
  closeLoginModel,
  //////////////
  openSignupModel,
  closeSignupModel,
  //////////////
  openEmailModel,
  closeEmailModel,
  //////////////
  openForgetPasswordModel,
  closeForgetPasswordModel,
  //////////////
  openVerificationModel,
  closeVerificationModel,
  //////////////
  openVerifiedModel,
  closeVerifiedModel,
  //////////////
  openPasswordChangedModel,
  closePasswordChangedModel,
  //////////////
  openResendPasswordModel,
  closeResendPasswordModel,
  //////////////
  openResendPasswordFormModel,
  closeResendPasswordFormModel,
  //////////////
  openSafetyModel,
  closeSafetyModel,
  //////////////
  openVerifyNumberModel,
  closeVerifyNumberModel,
  //////////////
  openVerifiedNumberModel,
  closeVerifiedNumberModel,
  ////////////////
  closeResendOTPModel,
} from "@store/modelSlice"; // Replace with correct import path

import UserProfile from "../UserProfile";
import CityFilter from "../CityFilter";
import { userLoggedOut } from "@store/loginSlice";
import { fetchUserData, profilePicture } from "@store/loginSlice";
import { closeOTPInputModel, openOTPInputModel } from "@store/modelSlice";

import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";

import CategoryContent from "./models/CategoryContent";
import { setFCMToken } from "@store/loginSlice";
const Navbar = () => {
  const { t } = useTranslate();
  const location = useLocation();
  const currentPath = location.pathname;
  const navItems = [
    {
      link: "/notifications",
      icon: faBell,
      text: t("notifications"),
    },
    {
      link: "/my-searches",
      icon: faSearch,
      text: t("my_searches"),
    },
    {
      link: "/my-favourites",
      icon: faHeart,
      text: t("favorites"),
    },
    {
      link: "/chats",
      icon: faComment,
      text: t("chats"),
    },
    {
      link: "/my-ads",
      icon: faTableList,
      text: t("my_ads"),
    },
    // Add other items in a similar structure
  ];

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const language = useSelector(languageState);
  const [activeIcon, setActiveIcon] = useState("home");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 994);
  const isLoggedIn = useSelector((state) => state?.login?.isLoggedIn);
  const userProfilePic = useSelector(profilePicture);
  const isEmailLoginOpen = useSelector((state) => state.model.emailModelOpen);
  const isLoginModalOpen = useSelector((state) => state.model.loginModelOpen);
  const isSignupModalOpen = useSelector((state) => state.model.signupModelOpen);

  /////////////////////////Motors wala Kaam Start//////////////
  const mainCategories = useSelector((state) => state?.category?.categoryData);
  /////////////////////////Motors wala Kaam End///////////////////////////////////////
  const isVerificationModelOpen = useSelector(
    (state) => state?.model?.verificationModelOpen
  );
  const isVerifiedModelOpen = useSelector(
    (state) => state?.model?.verifiedModelOpen
  );
  const isForgetpasswordModalOpen = useSelector(
    (state) => state?.model?.forgetPasswordModelOpen
  );
  const isResendPasswordModalOpen = useSelector(
    (state) => state?.model?.resendPasswordModelOpen
  );
  const isResendPasswordFormModalOpen = useSelector(
    (state) => state?.model?.resetPasswordFormModelOpen
  );
  const isPasswordChangedModalOpen = useSelector(
    (state) => state?.model?.passwordChangedModelOpen
  );
  const isSafetyModelOpen = useSelector(
    (state) => state?.model?.safetyModelOpen
  );
  const isVerifyNumberModelOpen = useSelector(
    (state) => state?.model?.isVerifyNumberModelOpen
  );
  const isVerifiedNumberModelOpen = useSelector(
    (state) => state?.model?.isVerifiedNumberModelOpen
  );
  const isResendOTPModelOpen = useSelector(
    (state) => state?.model?.isResendOTPModelOpen
  );
  const isOTPInputModelOpen = useSelector(
    (state) => state?.model?.isOTPInputModelOpen
  );
  const openSignupModalFunc = () => {
    dispatch(openSignupModel());
    dispatch(closeLoginModel());
  };

  const openLoginModalFunc = () => {
    dispatch(closeVerifiedModel());
    dispatch(closePasswordChangedModel());
    dispatch(openLoginModel());
  };
  const closeLoginModelFunc = () => {
    dispatch(closeLoginModel());
  };
  ////////////////////
  const openEmailModalFunc = () => {
    dispatch(closeLoginModel());
    dispatch(openEmailModel());
  };
  const closeEmailModalFunc = () => {
    dispatch(closeEmailModel());
  };
  ////////////////////
  const openForgetPasswordModelFunc = () => {
    dispatch(closeEmailModel());
    dispatch(openForgetPasswordModel());
  };
  const closeForgetPasswordModelFunc = () => {
    dispatch(closeForgetPasswordModel());
  };
  ////////////////////
  const openResendPasswordModleFunc = () => {
    dispatch(closeForgetPasswordModel());
    dispatch(openResendPasswordModel());
  };
  const closeResendPasswordModleFunc = () => {
    dispatch(closeResendPasswordModel());
  };
  const goBackFromResendPasswordModel = () => {
    dispatch(closeResendPasswordModel());
    dispatch(openForgetPasswordModel());
  };
  ////////////////////
  const openResendPasswordFormModelFunc = () => {
    dispatch(closeResendPasswordModel());
    dispatch(openResendPasswordFormModel());
  };
  const closeResendPasswordFormModelFunc = () => {
    dispatch(closeResendPasswordFormModel());
  };
  /////////////////
  const openPasswordChangedModelFunc = () => {
    dispatch(closeResendPasswordFormModel());
    dispatch(openPasswordChangedModel());
  };
  const closePasswordChangedModelFunc = () => {
    dispatch(closePasswordChangedModel());
  };
  ///////////////
  const backToLoginFromEmailLogin = () => {
    dispatch(closeEmailModel());
    dispatch(openLoginModel());
  };
  const backToEmailFromForgetPassword = () => {
    dispatch(closeForgetPasswordModel());
    dispatch(openEmailModel());
  };
  /////////////////////
  const openVerificationModelFunc = () => {
    dispatch(closeSignupModel());
    dispatch(openVerificationModel());
  };
  const closeVerificationModelFunc = () => {
    dispatch(closeVerificationModel());
  };
  const goBackFromVerificationModel = () => {
    dispatch(closeVerificationModel());
    dispatch(openSignupModel());
  };
  ///////////////////////////
  const openVerifiedModelFunc = () => {
    dispatch(closeOTPInputModel());
    dispatch(closeVerificationModel());
    dispatch(openVerifiedModel());
  };
  const closeVerifiedModelFunc = () => {
    dispatch(closeVerifiedModel());
  };
  ///////////////////////////
  const openSafetyModelFunc = () => {
    dispatch(openSafetyModel());
  };
  const closeSafetyModelFunc = () => {
    dispatch(closeSafetyModel());
  };
  ////////////////////////
  const openVerifyNumberModelFunc = () => {
    dispatch(closeSafetyModel());
    dispatch(openVerifyNumberModel());
  };
  const closeVerifyNumberModelFunc = () => {
    dispatch(closeVerifyNumberModel());
  };
  const goBackFromVerifyNumberModel = () => {
    dispatch(closeVerifyNumberModel());
    dispatch(openSafetyModel());
  };
  ///////////////////////
  const openVerifiedNumberModelFunc = () => {
    dispatch(closeVerifyNumberModel());
    dispatch(openVerifiedNumberModel());
  };
  const closeVerifiedNumberModelFunc = () => {
    dispatch(closeVerifiedNumberModel());
  };

  const handleLogout = () => {
    // Clear data from localStorage
    localStorage.removeItem("token");
    dispatch(setFCMToken(null));
    dispatch(userLoggedOut());
    navigate("/");
  };
  const openOTPModel = () => {
    dispatch(closeEmailModel());
    dispatch(openVerificationModel());
  };
  const closeResendOTPModelFunc = () => {
    dispatch(closeResendOTPModel());
  };
  const goBackToEmailModelFunc = () => {
    dispatch(closeResendOTPModel());
    dispatch(openEmailModel());
  };
  const openOTPInputModelFunc = () => {
    dispatch(closeResendOTPModel());
    dispatch(openOTPInputModel());
  };
  const closeOTPInputModelFunc = () => {
    dispatch(closeOTPInputModel());
  };
  const goBackToResendModelFunc = () => {
    dispatch(closeOTPInputModel());
    dispatch(closeResendOTPModel());
  };
  useEffect(() => {
    dispatch(fetchCategory(0));
  }, []);
  const handleNavigation = () => {
    navigate(-1);
  };

  const handlePlaceAdsButton = async () => {
    if (isLoggedIn) {
      try {
        const token = localStorage.getItem("token");
        const response = await clientBaseURL.get(clientEndPoints.checkToken, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const isVerified = response?.data?.data?.IsVerified;
        if (isVerified === false) {
          openSafetyModelFunc();
        } else {
          navigate("/ads-menu");
        }
      } catch (error) {
        if (error?.response) {
          toast.error(
            error?.response?.data?.error || error?.response?.data?.message
          );
        }
      }
    } else {
      dispatch(openLoginModel());
    }
  };
  useEffect(() => {
    dispatch(fetchUserData());
  }, [dispatch]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 990);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleIconClick = (icon) => {
    setActiveIcon(icon);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleLinkClick = () => {
    // Close the dropdown when any link is clicked
    setDropdownOpen(false);
  };

  const openChat = () => {
    if (isLoggedIn) {
      navigate("/chats");
    } else {
      dispatch(openLoginModel());
    }
  };

  const openFeveroites = () => {
    if (isLoggedIn) {
      navigate("/my-favourites");
    } else {
      dispatch(openLoginModel());
    }
  };

  const openMyAds = () => {
    if (isLoggedIn) {
      navigate("/my-ads");
    } else {
      dispatch(openLoginModel());
    }
  };

  const openMySearch = () => {
    if (isLoggedIn) {
      navigate("my-searches");
    } else {
      dispatch(openLoginModel());
    }
  };

  const openNotification = () => {
    if (isLoggedIn) {
      navigate("/notifications");
    } else {
      dispatch(openLoginModel());
    }
  };

  return (
    <>
      {isMobile ? (
        <nav className="bg-white">
          <div className="max-w-screen-xl flex flex-wrap items-center justify-center mx-auto px-4 shadow-md">
            <div className="flex justify-between items-center w-full" dir="ltr">
              {currentPath !== "/" && (
                <FontAwesomeIcon
                  icon={faAngleLeft}
                  dir="ltr"
                  className="w-6 h-6"
                  onClick={handleNavigation}
                />
              )}

              <Logo className="w-20 mx-auto " />
            </div>
          </div>

          <div className="fixed bottom-0 left-0 w-full bg-white py-2 shadow-[rgba(0,0,15,0.5)_10px_5px_4px_0px]  flex justify-around items-center z-10">
            <div className="bottom-0 left-0 w-full bg-white flex justify-around items-center  z-30">
              <Link
                to="/"
                onClick={() => {
                  handleIconClick("home");
                  handleLinkClick();
                }}
                className={`text-2md ${
                  activeIcon === "home" ? "text-primary" : "text-tertiary"
                }`}
              >
                <FontAwesomeIcon icon={faHome} className="w-6 h-6" />
              </Link>
              <button
                onClick={() => {
                  handleIconClick("search");
                  handleLinkClick();
                  openMySearch();
                }}
                className={`text-2md ${
                  activeIcon === "search" ? "text-primary" : "text-tertiary"
                }`}
              >
                <FontAwesomeIcon icon={faMagnifyingGlass} className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={() => {
                  // handleIconClick("home");
                  handleLinkClick();
                  handlePlaceAdsButton();
                }}
                className={`text-2xl text-primary`}
              >
                <FontAwesomeIcon icon={faPlusCircle} className="w-8 h-8" />
              </button>

              <button
                onClick={() => {
                  handleIconClick("chats");
                  handleLinkClick();
                  openChat();
                }}
                className={`text-2md ${
                  activeIcon === "chats" ? "text-primary" : "text-tertiary"
                }`}
              >
                <FontAwesomeIcon icon={faComment} className="w-6 h-6" />
              </button>
              <button
                onClick={() => {
                  handleIconClick("menu");
                  toggleDropdown();
                }}
                className={`text-2md ${
                  activeIcon === "menu" ? "text-primary" : "text-tertiary"
                }`}
              >
                <FontAwesomeIcon icon={faUser} className="w-6 h-6" />
              </button>
            </div>
            {/* Dropdown */}
            {dropdownOpen && (
              <div className="fixed bottom-0 top-0 left-0 w-full bg-white mb-10 overflow-y-auto">
                <div className="items-center my-4 text-center">
                  {userProfilePic &&
                  userProfilePic.ProfilePicture &&
                  userProfilePic.ProfilePicture.length > 0 ? (
                    <>
                      <img
                        src={userProfilePic.ProfilePicture}
                        alt="User Profile"
                        className="w-14 h-14 mx-auto border rounded-full"
                      />
                      <p className="mx-auto mt-4 font-bold text-lg">
                        {userProfilePic.Name}
                      </p>
                    </>
                  ) : (
                    <Logo className="h-7 mx-auto" />
                  )}
                  {/* <Logo className="h-7 mx-auto" /> */}
                </div>
                <hr className="mx-4 border-tertiary" />
                {/* Add dropdown items */}
                <div className="my-4">
                  {isLoggedIn ? (
                    <>
                      <Link
                        to="/my-profile"
                        className="text-tertiary text-lg font-semibold block m-4"
                        onClick={() => {
                          handleLinkClick();
                        }}
                      >
                        {t("my_profile")}
                      </Link>
                      <hr className="mx-4 border-tertiary" />
                      <Link
                        to="/account-settings"
                        className="text-tertiary text-lg font-semibold block m-4"
                        onClick={() => {
                          handleLinkClick();
                        }}
                      >
                        {t("account_settings")}
                      </Link>
                    </>
                  ) : (
                    <>
                      <span
                        className="text-primary mx-4 text-lg font-semibold cursor-pointer"
                        onClick={() => {
                          handleIconClick("home");
                          toggleDropdown();
                          openLoginModalFunc();
                        }}
                      >
                        {t("login")}
                      </span>
                      <span className="mx-1 text-lg font-semibold text-tertiary">
                        {t("or")}
                      </span>
                      <span
                        className="text-primary text-lg font-semibold cursor-pointer"
                        onClick={() => {
                          handleIconClick("home");
                          toggleDropdown();
                          openSignupModalFunc();
                        }}
                      >
                        {t("register")}
                      </span>
                    </>
                  )}
                </div>
                <hr className="mx-4 border-tertiary" />
                <div className="mb-2">
                  <button
                    className="text-tertiary text-lg font-semibold block m-4 "
                    onClick={() => {
                      handleLinkClick();
                      openNotification();
                    }}
                  >
                    {t("notifications")}
                  </button>
                  <hr className="mx-4 border-tertiary" />
                  <button
                    className="text-tertiary text-lg font-semibold block m-4 "
                    onClick={() => {
                      handleIconClick("search");
                      handleLinkClick();
                      openMySearch();
                    }}
                  >
                    {t("my_search")}
                  </button>
                  <hr className="mx-4 border-tertiary" />
                  <button
                    className="text-tertiary text-lg font-semibold block m-4"
                    onClick={() => {
                      handleIconClick("chats");
                      handleLinkClick();
                      openChat();
                    }}
                  >
                    {t("my_chats")}
                  </button>
                  <hr className="mx-4 border-tertiary" />
                  <button
                    className="text-tertiary text-lg font-semibold block m-4"
                    onClick={() => {
                      handleLinkClick();
                      openMyAds();
                    }}
                  >
                    {t("my_ads")}
                  </button>
                  <hr className="mx-4 border-tertiary" />
                  <button
                    className="text-tertiary text-lg font-semibold block m-4 "
                    onClick={() => {
                      handleLinkClick();
                      openFeveroites();
                    }}
                  >
                    {t("my_favorites")}
                  </button>
                  <hr className="mx-4 border-tertiary" />
                  <div className="flex items-center justify-between text-tertiary text-lg w-full font-semibold mx-4 my-2">
                    <p className="">{t("city")}</p>
                    <CityFilter className="mx-4" />
                  </div>
                  <hr className="mx-4 border-tertiary" />
                  <Link
                    to="/contact-us"
                    className="text-tertiary text-lg font-semibold block m-4 "
                    onClick={() => {
                      handleLinkClick();
                    }}
                  >
                    {t("contact_us")}
                  </Link>
                  <hr className="mx-4 border-tertiary" />
                  <Link
                    to="/about-us"
                    className="text-tertiary text-lg font-semibold block m-4 "
                    onClick={() => {
                      handleLinkClick();
                    }}
                  >
                    {t("about_us")}
                  </Link>
                  <hr className="mx-4  border-tertiary" />
                  <Link
                    to="/term-of-use"
                    className="text-tertiary text-lg font-semibold block m-4 "
                    onClick={() => {
                      handleLinkClick();
                    }}
                  >
                    {t("terms_of_use")}
                  </Link>
                  <hr className="mx-4 border-tertiary" />{" "}
                  <Link
                    to="/privacy-policy"
                    className="text-tertiary text-lg font-semibold block m-4 "
                    onClick={() => {
                      handleLinkClick();
                    }}
                  >
                    {t("privacy_policy")}
                  </Link>
                  <hr className="mx-4  border-tertiary" />
                  {isLoggedIn ? (
                    <>
                      <Link
                        to="/"
                        className="text-tertiary text-lg font-semibold block m-4 "
                        onClick={() => {
                          handleLogout();
                          handleLinkClick();
                        }}
                      >
                        {t("logout")}
                      </Link>
                      <hr className="mx-4  border-tertiary" />
                    </>
                  ) : (
                    <></>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Render the Login Modal conditionally */}
          {isLoginModalOpen && (
            <Login
              closeModel={closeLoginModelFunc}
              openModel={openSignupModalFunc}
              openEmailModalFunc={openEmailModalFunc}
            />
          )}
          {/* Render the Signup Modal conditionally */}
          {isSignupModalOpen && <Signup />}
          {isEmailLoginOpen && (
            <EmailLogin
              closeModel={closeEmailModalFunc}
              goBack={backToLoginFromEmailLogin}
              openForgetPasswordModelFunc={openForgetPasswordModelFunc}
            />
          )}
          {isForgetpasswordModalOpen && (
            <ForgetPassword
              closeModel={closeForgetPasswordModelFunc}
              goBack={backToEmailFromForgetPassword}
            />
          )}
        </nav>
      ) : (
        <nav className="bg-white ">
          <div className="border-b border-gray-200">
            <div className="max-w-screen-xl flex items-center justify-between  mx-auto lg:px-4 xl:px-2 py-2">
              <div className="flex justify-between">
                <div className="flex items-center">
                  <Logo className="w-14" />
                </div>
                <div className={`${language === "en" ? "ml-3" : "mr-3"} w-28`}>
                  <CityFilter />
                </div>
              </div>
              <div
                className="hidden w-full md:block md:w-auto"
                id="navbar-dropdown"
              >
                <NavbarList items={navItems} />
              </div>
              <div className="flex items-center gap-5">
                <>
                  {isLoggedIn ? (
                    <UserProfile onLogout={handleLogout} />
                  ) : (
                    <div className="flex justify-between text-sm">
                      <span
                        className="text-primary text-sm font-semibold cursor-pointer"
                        onClick={openLoginModalFunc}
                      >
                        {t("login")}
                      </span>

                      <span className="mx-1 text-sm font-semibold">
                        {t("or")}
                      </span>

                      <span
                        className="text-primary text-sm font-semibold cursor-pointer"
                        onClick={openSignupModalFunc}
                      >
                        {t("register")}
                      </span>
                    </div>
                  )}
                </>

                <button
                  type="button"
                  className="bg-primary text-white text-sm px-4 py-2 rounded-md font-semibold"
                  onClick={handlePlaceAdsButton}
                >
                  {t("place_ads")}
                </button>
              </div>
            </div>
          </div>
          <div className="border-b border-gray-200">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto lg:px-4 xl:px-2 py-2 ">
              <div className="flex  justify-center items-center gap-10 mx-auto">
                {mainCategories?.map((item) => (
                  <Popover
                    placement="bottomLeft"
                    content={
                      <CategoryContent
                        parentCategory={item}
                        hovertedCategoryData={item}
                        shouldShowOtherContent={true}
                      />
                    }
                    className="text-secondary font-Montserrat text-sm hover:text-primary active:border-none active:shadow-none font-semibold"
                    overlayClassName="custom-overlay"
                    trigger={"hover"}
                    arrow={false}
                  >
                    <Button className="border-none shadow-none p-0 m-0 outline-none">
                      {language === "en" ? item?.name : item?.name_ar}
                    </Button>
                  </Popover>
                ))}
              </div>
            </div>
          </div>
          {/* Render the Login Modal conditionally */}
          {isLoginModalOpen && (
            <Login
              closeModel={closeLoginModelFunc}
              openModel={openSignupModalFunc}
              openEmailModalFunc={openEmailModalFunc}
            />
          )}
          {/* Render the Signup Modal conditionally */}
          {isSignupModalOpen && (
            <Signup openModel={openVerificationModelFunc} />
          )}
          {isEmailLoginOpen && (
            <EmailLogin
              closeModel={closeEmailModalFunc}
              goBack={backToLoginFromEmailLogin}
              openOTPModel={openOTPModel}
              openForgetPasswordModelFunc={openForgetPasswordModelFunc}
            />
          )}
          {isForgetpasswordModalOpen && (
            <ForgetPassword
              closeModel={closeForgetPasswordModelFunc}
              goBack={backToEmailFromForgetPassword}
              openModel={openResendPasswordModleFunc}
            />
          )}
          {isVerificationModelOpen && (
            <VerificationModel
              heading={t("verify_email")}
              paragraph={t("enter_verification_code")}
              openModel={openVerifiedModelFunc}
              closeModel={closeVerificationModelFunc}
              goBack={goBackFromVerificationModel}
            />
          )}
          {isVerifiedModelOpen && (
            <VerifiedModel
              heading={t("verify_email")}
              paragraph={t("email_successfully_verified")}
              buttonText="Login"
              openModel={openLoginModalFunc}
              closeModel={closeVerifiedModelFunc}
            />
          )}
          {isResendPasswordModalOpen && (
            <ResendPasswordModel
              heading={t("reset_account_password")}
              paragraph={t("reset_account_password_msg")}
              closeModel={closeResendPasswordModleFunc}
              openModel={openResendPasswordFormModelFunc}
              goBack={goBackFromResendPasswordModel}
            />
          )}
          {isResendPasswordFormModalOpen && (
            <ResendPasswordForm
              closeModel={closeResendPasswordFormModelFunc}
              openModel={openPasswordChangedModelFunc}
            />
          )}
          {isPasswordChangedModalOpen && (
            <VerifiedModel
              heading={t("password_changed")}
              paragraph={t("password_change_msg")}
              buttonText="Login"
              openModel={openLoginModalFunc}
              closeModel={closePasswordChangedModelFunc}
            />
          )}
          {isSafetyModelOpen && (
            <SafetyModel
              closeModel={closeSafetyModelFunc}
              openModel={openVerifyNumberModelFunc}
            />
          )}
          {isVerifyNumberModelOpen && (
            <VerifyNumberModel
              heading={t("verify_your_number")}
              paragraph={t("activate_via_number_otp")}
              openModel={openVerifiedNumberModelFunc}
              closeModel={closeVerifyNumberModelFunc}
              goBack={goBackFromVerifyNumberModel}
            />
          )}
          {isVerifiedNumberModelOpen && (
            <NumberVerified
              buttonText="Okay"
              closeModel={closeVerifiedNumberModelFunc}
            />
          )}
          {isResendOTPModelOpen && (
            <ResendOTP
              closeModel={closeResendOTPModelFunc}
              goBack={goBackToEmailModelFunc}
              openModel={openOTPInputModelFunc}
            />
          )}
          {isOTPInputModelOpen && (
            <OTPInputForm
              closeModel={closeOTPInputModelFunc}
              goBack={goBackToResendModelFunc}
              openModel={openVerifiedModelFunc}
            />
          )}
        </nav>
      )}
    </>
  );
};

export default Navbar;
