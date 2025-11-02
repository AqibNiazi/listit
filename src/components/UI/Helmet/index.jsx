import React from "react";
import { Helmet } from "react-helmet";
const HeaderHelmet = ({ children }) => {
  return <Helmet>{children}</Helmet>;
};

export default HeaderHelmet;
