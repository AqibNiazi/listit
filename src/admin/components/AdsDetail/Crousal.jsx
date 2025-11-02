import CrousalCar from "../../assets/tempimages/crousalcar.png";
import Car1 from "../../assets/tempimages/car1.png";
import Car2 from "../../assets/tempimages/car2.png";
import Car3 from "../../assets/tempimages/car3.png";
import Car4 from "../../assets/tempimages/car4.png";
import { RightOutlined } from "@ant-design/icons";
import { LeftOutlined } from "@ant-design/icons";

import React, { useEffect, useRef, useState } from "react";
import "./crousal.css";

const Crousal = ({ imgArr }) => {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);
  useEffect(() => {
    setImages(imgArr);
  }, [imgArr]);
  const selectedImg = (data, index) => {
    const selectedImage = containerRef.current.children[index];
    setCurrentIndex((prev) => (prev = index));
    selectedImage.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "end",
    });
  };
  const right = () => {
    if (images?.length === 0) return;
    const selectedImage =
      containerRef.current.children[(currentIndex + 1) % images.length];
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    selectedImage.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "end",
    });
  };
  const left = () => {
    if (images?.length === 0) return;

    const selectedImage =
      containerRef.current.children[
        (currentIndex - 1 + images.length) % images.length
      ];
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
    selectedImage.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "end",
    });
  };

  return (
    <div className="crouslMain">
      <div className="crousalImgWrapper">
        <img src={images[currentIndex]} alt="no data" />
        <div className="rightarrow" onClick={right}>
          <RightOutlined />
        </div>
        <div className="leftarrow" onClick={left}>
          <LeftOutlined />
        </div>
        <div className="crousalimageinfo">
          {images?.length > 0
            ? `${currentIndex + 1} of ${images?.length} photos`
            : "0 of 0 photos"}
        </div>
      </div>
      <div className="crousalImagesListWrapper">
        <div className="crousalSingleImgItem" ref={containerRef}>
          {images?.map((item, index) => (
            <img
              key={index}
              src={item}
              onClick={() => selectedImg(item, index)}
              alt=""
              style={{
                border: currentIndex === index ? "3px solid #a2b615" : "none",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Crousal;
