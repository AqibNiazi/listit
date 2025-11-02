import React from "react";

const Container = ({ children, className }) => {
  return (
    <div className={`flex justify-center`}>
      <div className={`w-full mx-4 xl:mx-2  ${className}`}>{children}</div>
    </div>
  );
};

export default Container;
