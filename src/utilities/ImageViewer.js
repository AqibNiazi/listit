import React, { useEffect, useState } from "react";

import { Image } from "antd";
const ImageViewer = ({
  visible,
  setVisible,
  selectedImage,
  setSelectedImage,
}) => {
  const [scaleStep, setScaleStep] = useState(5);
  useEffect(() => {
    console.log(selectedImage);
  }, [selectedImage]);
  return (
    <Image
      width={250}
      style={{
        display: "none",
      }}
      src={selectedImage}
      preview={{
        visible,
        scaleStep,
        // src: { selectedImage },
        onVisibleChange: (value) => {
          setVisible(value);
          setSelectedImage(null);
        },
      }}
    />
  );
};

export default ImageViewer;
