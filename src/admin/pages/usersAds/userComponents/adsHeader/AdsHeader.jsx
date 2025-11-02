import React, { useEffect, useState } from "react";
import "./adsheader.css";
import { DatePicker } from "antd";
import { useParams } from "react-router-dom";
import Avatar from "../../../../assets/icons/Avatar.png";

const { RangePicker } = DatePicker;

const AdsHeader = ({ userProfileData }) => {
  const { id } = useParams();
  const [userProfile, setUserProfile] = useState(Avatar);
  const [username, setUsername] = useState("");

  useEffect(() => {
    console.log("profile", userProfileData[0]?.profilePicture);
    // return;
    if (userProfileData?.length > 0) {
      if (userProfileData[0]?.name) {
        setUsername(userProfileData[0]?.name);
      } else {
        setUsername("unKnown");
      }
      if (userProfileData[0]?.profilePicture) {
        setUserProfile(userProfileData[0]?.profilePicture);
      } else {
        setUserProfile(Avatar);
      }
    } else {
      setUserProfile(Avatar);
      setUsername("unKnown");
    }
  }, [userProfileData]);

  return (
    <>
      <div className="useradsHeaderMain">
        <div className="rightContainerhead">
          <h1>Ad Posted Per User</h1>
        </div>
      </div>
      <div className="flex items-center gap-4  mt-[30px]">
        <div className="h-[110px] w-[110px] rounded-full]">
          <img
            src={userProfile}
            alt="user profile"
            className="h-full w-full object-cover rounded-full box-Shadow"
          />
        </div>
        <h1 className="font-Montserrat font-bold text-[28px]">{username}</h1>
      </div>
    </>
  );
};

export default AdsHeader;
