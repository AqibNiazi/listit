import React, { useEffect } from "react";
import { ContainerFluid, Container } from "@UI";

import ProfileHeader from "../UI/ProfileHeader";
import { useDispatch, useSelector } from "react-redux";
import { openSafetyModel } from "@store/modelSlice";
import { fetchUserData } from "@store/loginSlice";
import UserName from "../UI/ListItem/ChangeName";
import ChangeEmail from "../UI/ListItem/ChangeEmail";
import DeleteAccount from "../UI/ListItem/DeleteAccount";
import ChangePhone from "../UI/ListItem/ChangePhone";
import Notifications from "../UI/ListItem/Notifications";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
const AccountSettings = () => {
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const userData = useSelector((state) => state?.login?.userData);
  const dispatch = useDispatch();
  const openSafetyModelFunc = () => {
    dispatch(openSafetyModel());
  };
  useEffect(() => {
    dispatch(fetchUserData());
  }, [dispatch]);

  return (
    <ContainerFluid className="my-4">
      <ProfileHeader
        heading={`${t("account_settings")}`}
        detail={`${t("account_settings")}`}
      />
      <Container className="mb-4">
        <ul className="mx-4 md:mx-0 my-4 md:my-0">
          <UserName label={`${t("name")}`} value={userData?.Name} />
          {userData?.IsVerified === false && (
            <p className="flex flex-col sm:flex-row justify-center text-center font-Montserrat text-secondary font-semibold  text-xl mb-4 ">
              <span> {t("post_ad_instruction")}</span>
              <span
                className={`text-primary cursor-pointer ${
                  lang === "en" ? "pl-1" : "pr-1"
                } `}
                onClick={() => openSafetyModelFunc()}
              >
                {t("verify_mobile_number")}
              </span>
            </p>
          )}
          <ChangePhone
            label={`${t("phone")}`}
            value={userData?.PhoneNumber}
            openModel={() => openSafetyModelFunc()}
            isVerified={userData?.IsVerified}
          />
          {/* <ChangeEmail label={`${t("email")}`} value={userData?.Email} /> */}
          <Notifications
            label={`${t("notification")}`}
            value={`${t("enable_notifications")}`}
          />
          <DeleteAccount
            label={`${t("deactivate")}`}
            value={`${t("delete_my_account")}`}
          />
        </ul>
      </Container>
    </ContainerFluid>
  );
};

export default AccountSettings;
