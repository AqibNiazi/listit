import { useEffect, useState } from "react";
import "./profile.css";
// import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { changeLanguage } from "../../store/slices/changeLanguageSlice";
import i18n from "../../lang/i18n";
import { EditOutlined } from "@ant-design/icons";
import ShowProfile from "./showProfile/ShowProfile";
import { useNavigate, useParams } from "react-router-dom";
import EditProfile from "./editProfile/EditProfile";

const Profile = () => {
  // const { t } = useTranslation();
  // const [locale, setLocale] = useState(i18n.language);
  // const selectedLang = useSelector((store) => store.languageSlice.language);
  // i18n.on("languageChanged", (lng) => setLocale(i18n.language));
  // function ChangeLanguageHandler(e) {
  //   i18n.changeLanguage(e.target.value);
  // }
  // useEffect(() => {
  //   dispatch(changeLanguage(locale));
  // }, [locale]);

  const dispatch = useDispatch();
  const naviagte = useNavigate();
  const { id } = useParams();
  const Edit = () => {
    naviagte("/admin/settings/profile/edit");
  };
  const Cancel = () => {
    naviagte("/admin/settings/profile");
  };

  return (
    <div className="profileMain">
      <div className="rightContainerhead">
        <h1>Profile</h1>
      </div>
      <div className="profileBelow ">
        <div className="profileBtnsWrapper">
          {id === "edit" ? (
            <div className="savebtnsMain">
              <button onClick={Cancel} className="profileCancelBtn">
                Cancel
              </button>
              <button className="profilebtn">Save Changes</button>
            </div>
          ) : (
            <button className="profilebtn" onClick={Edit}>
              <EditOutlined />
              Edit Profile
            </button>
          )}
        </div>
        <div className="profileForm">
          {id === "edit" ? <EditProfile /> : <ShowProfile />}
          <div className="changePassMain">
            <span className="security">Security</span>
            <div className="profileBtnsWrapper profileSecuritybelow">
              <span className="profileheading">Password</span>
              <button className="profilebtn">
                <EditOutlined />
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

// <select onChange={(e) => ChangeLanguageHandler(e)} value={selectedLang}>
//   <option value={"en"}>English</option>
//   <option value={"ar"}>{t("arabic")}</option>
// </select>;
