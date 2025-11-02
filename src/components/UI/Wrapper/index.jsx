import React from "react";

const Wrapper = ({ children, className }) => {
  return (
    <div className={`flex flex-col md:flex-row justify-between  ${className}`}>
      {children}
    </div>
  );
};

export default Wrapper;
