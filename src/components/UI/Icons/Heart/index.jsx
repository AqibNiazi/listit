import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faSolidHeart } from "@fortawesome/free-solid-svg-icons";
import { faHeart as faRegularHeart } from "@fortawesome/free-regular-svg-icons";
const Heart = ({ className }) => {
  return <FontAwesomeIcon icon={faRegularHeart} className={className} />;
};
export default Heart;
