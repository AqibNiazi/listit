import React from "react";
import { Link } from "react-router-dom";
import useTranslate from "@hooks/useTranslate"; //(import hook)


const SocialLinks = ({ links }) => {
  const { t } = useTranslate();
  return (
    <div className="flex flex-col justify-start  mx-4 xl:mx-2">
      <h5 className="mb-2.5 font-Montserrat  text-secondary font-semibold text-lg">
        {t("get_social")}
      </h5>
      <ul className="mb-0 list-none">
        {links.map((link, index) => (
          <li
            key={index}
            className="font-Montserrat font-normal text-secondary hover:text-primary my-1 hover:cursor-pointer"
          >
            <Link to={link.url}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SocialLinks;
