import React from "react";

const InfoWrapper = ({ children, className }) => {
  return (
    <div
      className={`flex flex-col justify-around items-center bg-white max-w-lg max-h-[30rem] p-6 ${className}`}
    >
      {children}
    </div>
  );
};

export default InfoWrapper;
