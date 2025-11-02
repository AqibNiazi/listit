import React, { useState, useEffect } from "react";
import SocialLinks from "./SocialLinks";
import SupportLinks from "./SupportLinks";
import CompanyLinks from "./CompanyLinks";
import LocationList from "./LocationList";
import LanguageList from "./LanguageList";
import useTranslate from "@hooks/useTranslate"; //(import hook)
import cityData from "../CityFilter/cityData";
import { TimeYear } from "@helper";
import { languageState } from "@store/translationSlice";
import { useSelector } from "react-redux";
import { FloatingWhatsAppIcon } from "@UI";

const Footer = () => {
  const lang = useSelector(languageState);
  const languages = ["العربية", "English"];
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 992);
  const { t } = useTranslate();
  const socialMediaLinks = [
    { label: t("facebook"), url: "https://www.facebook.com/" },
    { label: t("twitter"), url: "https://twitter.com/" },
    { label: t("youtube"), url: "https://www.youtube.com/" },
    { label: t("instagram"), url: "https://www.instagram.com/" },
  ];
  const supportLinks = [{ label: t("contact_us"), url: "/contact-us" }];
  const companyLinks = [
    { label: t("about_us"), url: "/about-us" },
    { label: t("faq"), url: "/faq" },
    { label: t("terms_of_use"), url: "/term-of-use" },
    { label: t("privacy_policy"), url: "/privacy-policy" },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 992);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <footer className="w-full bg-white text-secondary border-t border-gray-200">
      <div className="max-w-screen-xl  mx-auto">
        <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2 grid-cols-2 py-4">
          {/*First links section*/}
          <CompanyLinks links={companyLinks} />
          {/*Second links section*/}
          <LocationList title={t("uae")} locations={cityData} />
          {/*Third links section*/}
          <SocialLinks links={socialMediaLinks} />
          {/*Fourth links section*/}
          <SupportLinks links={supportLinks} />
          {/*fifth links section*/}
          <LanguageList title={t("languages")} languages={languages} />
          {isMobile && (
            <FloatingWhatsAppIcon
              isMobile={isMobile}
              className="flex flex-col justify-start md:mx-auto mx-8"
            />
          )}
        </div>
      </div>

      {!isMobile && <FloatingWhatsAppIcon />}
      {/*Copyright section*/}
      <div className="w-full border-t border-gray-300  p-2 text-center text-secondary text-sm font-Montserrat">
        <p className="font-Montserrat text-secondary capitalize">
          {TimeYear(lang)}
          {t("footer_text")}
          {/* {currentYear} */}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
