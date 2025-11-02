import React from "react";
import { Link } from "react-router-dom";
import { logo } from "@Asset";
const Logo = ({ className }) => {
  return (
    <Link
      to={"/"}
      className={`flex justify-center cursor-pointer ${className}`}
    >
      <img src={logo} alt="listit logo" />
    </Link>
  );
};

export default Logo;
