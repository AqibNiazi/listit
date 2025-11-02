import React from "react";

const Image = ({ src, alt, className, onClick }) => {
  return (
    <img
      src={src}
      alt={alt}
      className={`w-full ${className}`}
      onClick={onClick}
    />
  );
};

export default Image;
