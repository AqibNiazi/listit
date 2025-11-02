import React from "react";
import { Hourglass } from "react-loader-spinner";

const Loader = ({ width, height, color }) => {
  return (
    <Hourglass
      visible={true}
      height={height || "80"}
      width={width || "80"}
      ariaLabel="hourglass-loading"
      wrapperStyle={{}}
      wrapperClass=""
      colors={color ? [color, color] : ["#A2B615", "#A2B615"]}
    />
  );
};

export default Loader;
