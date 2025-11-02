import React from "react";
import { Cross, Card } from "@UI";
import { Wrapper } from "../UI";
import { Avatar } from "@Asset";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";
import { getTranslatedValueWithAr, getTranslatedValue, TimeAgo } from "@helper";
import { useSelector } from "react-redux";



const ShowPhoneNumbers = ({ closeModel, userData }) => {

  const lang = useSelector(languageState);
  const { t } = useTranslate();

  const tipsData = [
    {
      id: 1,
      text: t("check_the_condition_of_the_item"),
    },

    {
      id: 2,
      text: t("meet_the_seller_in_person"),
    },

    {
      id: 3,
      text: t("don’t_wire_money_online"),
    },
  ];
  const reverseString = (str) => {
    return str.split('').reverse().join('');
  };

  return (
    <Card
      closeModel={closeModel}
      className="w-full sm:max-w-md mx-4 rounded-md"
    >
      <Cross closeModel={closeModel} className="p-2" />
      <Wrapper className="max-w-sm mx-auto mb-4 px-4 pb-4">
        <div className="w-full flex justify-between items-center mb-4">
          <img
            className={`w-14 h-14 rounded-full object-center mr-2 ${lang === "ar" ? "ml-2" : ""}`}
            src={
              userData?.ProfilePicture?.length > 0
                ? userData?.ProfilePicture
                : Avatar
            }
            alt="user"
          />
          <div className="w-full">
            <p className="flex justify-between font-normal text-sm font-Montserrat text-tertiary">
              <span className="text-sm">
                {t("joined")} {TimeAgo(lang, userData, "RegisteredAt")}
              </span>
              <span>{t("seller")}</span>
            </p>
            <p className="text-secondary text-lg font-semibold font-Montserrat">
              {userData?.Name}
            </p>
          </div>
        </div>
        <div className="w-full py-2 rounded-md text-white text-center  font-Montserrat font-semibold text-lg bg-primary mb-4">
          {userData?.PhoneNumber
            ? lang === "ar" ? reverseString(userData?.PhoneNumber) : userData?.PhoneNumber

            // getTranslatedValue(lang, userData, "PhoneNumber")
            : t("no_number_added_yet!")}
        </div>
        <div className="w-full bg-gray-300 rounded-md p-4">
          <p className="font-Montserrat text-base text-secondary pb-2">
            {t("tips_for_a_safer_transaction")}:
          </p>
          {tipsData?.map((items) => (
            <p
              key={items.id}
              className="text-sm font-Montserrat text-secondary"
            >
              <span className="mr-1">{items.id}.</span>
              <span>{items.text}</span>
            </p>
          ))}
        </div>
      </Wrapper>
    </Card>
  );
};

export default ShowPhoneNumbers;
