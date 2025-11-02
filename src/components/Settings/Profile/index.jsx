import React, { useState, useEffect } from "react";
import moment from "moment";
import { ContainerFluid, Container, BadgeCheck, Button } from "@UI";
import { RotatingLines } from "react-loader-spinner";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import ProfileHeader from "../UI/ProfileHeader";
import { useNavigate } from "react-router-dom";
import { Avatar } from "@Asset";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserData } from "@store/loginSlice";
import { Form, DatePicker, Select, Input } from "antd";
import useTranslate from "@hooks/useTranslate";
import dayjs from "dayjs";
import { languageState } from "@store/translationSlice";
import {
  fetchSystemSettings,
  fetchGenderData,
} from "@store/systemSettingsSlice";
import { openLoginModel, openSafetyModel } from "@store/modelSlice"; // Replace with correct import path

const Profile = () => {
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state?.login?.isLoggedIn);
  const userData = useSelector((state) => state?.login?.userData);
console.log("User Data", userData);
const [isLoading, setIsLoading] = useState(false);
const [profileInfo, setProfileInfo] = useState({
  gender: "",
  dob: null, // Initialize to null or a default date if necessary
  nationality: "",
});

const Countries = useSelector(
  (state) => state?.systemSettings?.systemSettingsData
);
const Gender = useSelector((state) => state?.systemSettings?.genderData);
const CountriesData = Countries?.["Countries"];
const GenderData = Gender?.["Gender"];
const openSafetyModelFunc = () => {
  dispatch(openSafetyModel());
};
useEffect(() => {
  dispatch(fetchUserData());
}, [dispatch]);

const accountSetting = () => {
  navigate("/account-settings");
};
useEffect(() => {
  dispatch(fetchSystemSettings("Countries"));
  dispatch(fetchGenderData("Gender"));
}, []);
const handleFileChange = async (event) => {
  setIsLoading(true);
  const files = event.target.files;

  if (files?.length > 0) {
    try {
      const formData = new FormData();

      // Add file type checks
      const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
      for (const file of files) {
        if (allowedTypes.includes(file.type)) {
          formData.append("files", file);
        } else {
          toast.error(`${t("invalid_filetype")}`, file.type);
          continue; // Skip this file
        }
      }

      if (formData.getAll("files").length === 0) {
        toast.error(`${t("invalid_images_types")}`);
        setIsLoading(false);
        return;
      }

      const response = await clientBaseURL.post(
        clientEndPoints.fileUpload,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.status >= 200 && response.status < 300) {
        const S3URLS = response?.data?.data;

        try {
          const token = localStorage.getItem("token");
          const res = await clientBaseURL.patch(
            clientEndPoints.updateProfile,
            {
              profilePicture: S3URLS, // Use S3URLS directly here
            },
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          if (res.status >= 200 && res.status < 300) {
            dispatch(fetchUserData());
            toast.success(res?.data?.message);
          }
        } catch (error) {
          if (error?.response) {
            toast.error(
              error?.response?.data?.error || error?.response?.data?.message
            );
          }
        }
      }
    } catch (error) {
      if (error?.response) {
        toast.error(
          error?.response?.data?.error || error?.response?.data?.message
        );
      }
    }

    setIsLoading(false);
  }
};
const myAdsNavigation = () => {
  if (isLoggedIn) {
    navigate("/my-ads");
  } else {
    dispatch(openLoginModel());
  }
};
const mySearchesNavigation = () => {
  if (isLoggedIn) {
    navigate("/my-searches");
  } else {
    dispatch(openLoginModel());
  }
};
const myFavNavigation = () => {
  if (isLoggedIn) {
    navigate("/my-favourites");
  } else {
    dispatch(openLoginModel());
  }
};
const data = [
  {
    id: "1",
    label: `${t("my_ads")}`,
    value: userData?.MyAds,
    details: `${t("ads_posted")}`,
    onClick: () => myAdsNavigation(),
  },
  {
    id: "2",
    label: `${t("my_searches")}`,
    value: userData?.Searches?.length || 0,
    details: `${t("saved_searches")}`,
    onClick: () => mySearchesNavigation(),
  },
  {
    id: "3",
    label: `${t("my_favorites")}`,
    value: userData?.FavouriteAds?.length,
    details: `${t("fav_ads_saved")}`,
    onClick: () => myFavNavigation(),
  },
];

const selectedGender = GenderData?.map((items) => {
  return {
    label: lang === "en" ? items?.name : items?.nameAr,
    value: items?.value,
  };
});
const selectedCountry = CountriesData?.map((items) => {
  return {
    label: lang === "en" ? items?.name : items?.nameAr,
    value: items?.value,
  };
});

const handleChange = (name, value) => {
  // Check if the name is "dob", if yes, use formattedDate, otherwise use value
  const newValue =
    name === "dob" ? (value ? dayjs(String(value)) : null) : value;
  setProfileInfo({
    ...profileInfo,
    [name]: newValue,
  });
};
useEffect(() => {
  if (userData) {
    const dobMoment = userData?.Dob ? moment(userData.Dob, "DD/MM/YYYY") : null;
    setProfileInfo({
      gender: userData?.Gender || "",
      dob: dobMoment,
      nationality: userData?.Nationality || "",
    });
  }
}, [userData]);
const updateUserProfile = async () => {
  try {
    const token = localStorage.getItem("token");
    const updateData = {}; // Create an empty object to store the fields to be updated

    // Check if gender is selected and add it to updateData
    if (profileInfo.gender) {
      updateData.gender = profileInfo.gender;
    }

    // Check if nationality is selected and add it to updateData
    if (profileInfo.nationality) {
      updateData.nationality = profileInfo.nationality;
    }

    // Check if dob is selected and add it to updateData
    if (profileInfo.dob) {
      updateData.dob = profileInfo.dob.format("DD/MM/YYYY");
    }

    // Check if any fields are selected for update
    if (Object.keys(updateData).length > 0) {
      const response = await clientBaseURL.patch(
        clientEndPoints.updateProfile,
        updateData, // Pass the updateData object with selected fields
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.status >= 200 && response.status < 300) {
        dispatch(fetchUserData());
        toast.success(
          lang === "en" ? response?.data?.message : response?.data?.message_ar
        );
      }
    } else {
      toast.info(`${t("no_fields_selected")}`);
    }
  } catch (error) {
    if (error?.response) {
      toast.error(
        lang === "en"
          ? error?.response?.data?.message
          : error?.response?.data?.message_ar
      );
    }
  }
};
const disabledDate = (current) => {
  // Disable dates before 01/01/1920 and after today
  return (
    current &&
    (current < moment("01/01/1920", "DD/MM/YYYY") ||
      current > moment().endOf("day"))
  );
};
return (
  <ContainerFluid className="my-4">
    <ProfileHeader
      heading={`${t("my_profile")}`}
      detail={`${t("my_profile")}`}
      className="hidden md:flex items-center"
    />
    <Container className="my-6">
      {/*First Section */}
      <div className="flex flex-col md:flex-row justify-between mb-4">
        <div className="flex flex-col justify-center items-center">
          <div className="w-32 h-32">
            <label htmlFor="fileInput">
              <img
                src={
                  userData?.ProfilePicture?.length > 0
                    ? userData?.ProfilePicture
                    : Avatar
                }
                className="border-2 border-primary rounded-full w-full h-full cursor-pointer"
                alt="user"
              />
            </label>

            <input
              type="file"
              id="fileInput"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
          </div>
          {isLoading ? (
            <div className="flex justify-center mb-4">
              <RotatingLines
                visible={true}
                height="50"
                width="50"
                color="grey"
                strokeWidth="5"
                strokeColor="#A2B615"
                animationDuration="0.75"
                ariaLabel="rotating-lines-loading"
              />
            </div>
          ) : (
            <p className="text-xl font-semibold py-2">{t("change_profile")}</p>
          )}
        </div>
        <div className="flex flex-col items-center md:items-end mx-4">
          <button
            className="text-primary font-semibold text-xl mb-6"
            type="button"
            onClick={accountSetting}
          >
            {t("account_settings")}
          </button>
          <div className="flex flex-col md:flex-row justify-center shadow-[rgba(50,_50,_105,_0.15)_0px_2px_5px_0px,_rgba(0,_0,_0,_0.05)_0px_1px_1px_0px]  px-0 py-0 md:px-4 md:py-4 w-full  md:mx-0 box-border ">
            {data?.map((items, index) => (
              <div
                key={items?.id}
                className={`text-center md:px-4 py-4 md:py-2 ${
                  index === 0 || index === 1
                    ? `${
                        lang === "en"
                          ? "border-b-2 md:border-r-2 md:border-b-0"
                          : "border-b-2 border-gray-300 md:border-l-2 md:border-b-0"
                      }`
                    : ""
                }`}
              >
                <p
                  className="text-secondary font-bold text-xl cursor-pointer hover:text-primary"
                  onClick={items.onClick}
                >
                  {items.label}
                </p>
                <p className="text-secondary font-bold text-xl">
                  {items.value != null ? items.value : 0}
                </p>
                <p className="text-secondary text-md">{items.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/*Second Section */}
      <div className="mx-4">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center w-full md:max-w-xl mb-4">
          <p className="font-semibold w-[18.5rem] text-lg lg:text-xl text-secondary mb-2 md:mb-0">
            {t("your_name")}
          </p>
          <Input
            value={userData?.Name}
            variant="outline"
            size="large"
            className="border border-gray-300 rounded-sm"
            disabled
          />
        </div>
        <div className="flex flex-col md:flex-row md:justify-between md:items-center w-full md:max-w-xl mb-4">
          <p className="font-semibold w-[18.5rem] text-lg lg:text-xl text-secondary mb-2 md:mb-0">
            {t("your_email")}
          </p>
          <Input
            value={userData?.Email}
            variant="outline"
            size="large"
            className="border border-gray-300 rounded-sm"
            disabled
          />
        </div>
        {userData?.IsVerified === false && (
          <div className="flex flex-col md:flex-row md:justify-between md:items-center w-full md:max-w-xl mb-4">
            <p className="font-semibold w-[18.5rem] text-lg lg:text-xl text-secondary mb-2 md:mb-0">
              {t("is_verified")}
            </p>
            <button
              className="flex items-center justify-center w-full md:max-w-xl p-2 border border-gray-300 hover:border-primary  rounded font-semibold text-center"
              type="button"
              onClick={() => openSafetyModelFunc()}
            >
              <span className="font-Montserrat"> {t("verify_account")}</span>
              <BadgeCheck className="w-5 h-5 ml-1" />
            </button>
          </div>
        )}
        <Form onFinish={updateUserProfile}>
          <div className="flex flex-col md:flex-row md:justify-between md:items-center w-full md:max-w-xl mb-4">
            <p className="font-semibold  text-lg lg:text-xl text-secondary mb-2 md:mb-0 ">
              {t("gender")}
            </p>

            <Select
              name="gender"
              className="w-full md:max-w-sm  hover:border-primary placeholder:font-Montserrat placeholder:text-gray-500"
              placeholder={t("gender_placeholder")} // Add placeholder prop here
              size="large"
              popupClassName={lang === "ar" ? "listitselect" : ""}
              onChange={(value) => handleChange("gender", value)}
              value={profileInfo.gender !== "" ? profileInfo.gender : undefined}
              options={selectedGender}
            />
          </div>

          <div className="flex flex-col md:flex-row md:justify-between md:items-center w-full md:max-w-xl mb-4">
            <p className="font-semibold text-lg lg:text-xl text-secondary mb-2 md:mb-0 font-Montserrat">
              {t("nationality")}
            </p>

            <Select
              name="nationality"
              className="w-full  md:max-w-sm  hover:border-primary"
              showSearch
              size="large"
              placeholder={t("nationality_placeholder")}
              popupClassName={lang === "ar" ? "listitselect" : ""}
              onChange={(value) => handleChange("nationality", value)}
              value={
                profileInfo?.nationality !== ""
                  ? profileInfo?.nationality
                  : undefined
              }
              options={selectedCountry}
            />
          </div>

          <div className="flex flex-col md:flex-row md:justify-between md:items-center w-full md:max-w-xl mb-4">
            <p className="font-semibold text-lg lg:text-xl text-secondary mb-2 md:mb-0">
              {t("dob")}
            </p>
            <DatePicker
              name="dob"
              format="DD/MM/YYYY"
              disabledDate={disabledDate}
              placeholder={t("select_date")}
              value={
                profileInfo.dob ? dayjs(String(profileInfo?.dob)) : undefined
              }
              onChange={(date) => handleChange("dob", date)}
              className="w-full md:max-w-sm rounded hover:border-primary"
              size="large"
            />
          </div>
          <div className="flex justify-center w-full md:max-w-xl mb-6">
            <Button
              className="bg-primary text-white px-4 py-2 rounded max-w-max font-Montserrat font-semibold"
              type="submit"
            >
              {t("update_profile")}
            </Button>
          </div>
        </Form>
      </div>
    </Container>
  </ContainerFluid>
);
};

export default Profile;
