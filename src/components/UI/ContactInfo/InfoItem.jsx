import React from "react";
import H2 from "../Headings/H2";
import { FontAwesomeIcon } from "../../Asset";
const InfoItem = ({ icon, iconText, infoText }) => {
  return (
    <div className="flex flex-col items-center  text-center py-7">
      <div className="flex justify-between items-center">
        <FontAwesomeIcon icon={icon} className="w-5 h-5" />
        <H2 className="font-bold text-xl ml-2">{iconText}</H2>
      </div>
      <div className="font-Montserrat font-semibold text-skyBlue text-xl text-primary">
        {infoText}
      </div>
    </div>
  );
};

export default InfoItem;
