import React, { useState } from "react";
import {
  FontAwesomeIcon,
  faWhatsapp,
  faEnvelope,
  faLinkedin,
  faXTwitter,
  faFacebook,
} from "@Asset";

import { Card, H3, Cross, Form, Button } from "@UI";
import { Divider } from "@mui/material";
import { Link } from "react-router-dom";
import useTranslate from "@hooks/useTranslate";
import { languageState } from "@store/translationSlice";
import { useSelector } from "react-redux";
import { Input } from "antd";

const ShareModel = ({ closeModel }) => {
  const [isCopied, setIsCopied] = useState(false);
  const lang = useSelector(languageState);
  const link = useSelector((state) => state?.auth?.shareLink);
  const { t } = useTranslate();
  const socialsIcons = [
    {
      iconSrc: faWhatsapp,
      iconText: t("whatsApp"),
      link: `https://web.whatsapp.com/send?text=${link}`,
      className: "text-[#25D366]",
    },
    {
      iconSrc: faFacebook,
      iconText: t("facebook"),
      link: `https://www.facebook.com/sharer/sharer.php?u=${link}`,
      className: "text-[#4267B2]",
    },
    {
      iconSrc: faXTwitter,
      iconText: t("x"),
      link: `https://twitter.com/share?url=${link}`,
      className: "text-[#14171A]",
    },
    {
      iconSrc: faLinkedin,
      iconText: t("linkedIn"),
      link: `https://linkedin.com/shareArticle?url=${link}`,
      className: "text-[#0077b5]",
    },
    {
      iconSrc: faEnvelope,
      iconText: t("email"),
      link: `mailto:?body=${link}`,
      className: "text-[#14171A]",
    },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(link).then(() => {
      setIsCopied(true);
      setTimeout(() => {
        setIsCopied(false);
      }, 2000); // Reset "Copied" text after 2 seconds
    });
  };

  return (
    <Card
      className="relative mx-4 lg:max-w-xl rounded-md"
      closeModel={closeModel}
    >
      <Cross closeModel={closeModel} className="absolute right-1 top-1" />

      <H3 className="text-center font-semibold text-lg text-secondary sm:text-xl  mt-6 mb-4">
        {t("share_this_ad")}
      </H3>

      <Divider />
      <div className="flex justify-between p-6">
        {socialsIcons?.map((items, index) => (
          <Link
            target="_blank"
            to={items.link}
            className="flex flex-col items-center text-center"
            key={index}
          >
            <FontAwesomeIcon
              icon={items.iconSrc}
              className={`w-8 h-8 ${items.className}`}
            />
            <p className="font-Montserrat text-lg hidden md:block font-normal">
              {items?.iconText}
            </p>
          </Link>
        ))}
      </div>
      <Form className="flex items-start px-6 ">
        <Input
          id="Name your Search"
          name="search_name"
          size="large"
          className="w-full rounded-md mb-6 border border-black"
          defaultValue={link}
          readOnly
        />
        <Button
          className={`bg-primary text-white py-1.5 max-w-max px-4 ml-2 rounded font-Montserrat text-lg font-semibold box-border mb-4 ${
            lang === "ar" ? "mr-2" : ""
          }`}
          onClick={handleCopy}
        >
          {isCopied ? t("copied") : t("copy")}
        </Button>
      </Form>
    </Card>
  );
};

export default ShareModel;
