import React, { useState, useEffect } from "react";
import useTranslate from "@hooks/useTranslate";
const Carousel = ({ adsImages, children }) => {
  const firstImage = adsImages[0];
  const { t } = useTranslate();
  const [selectedImage, setSelectedImage] = useState(firstImage);
  const [visibleImagesStartIndex, setVisibleImagesStartIndex] = useState(0);
  useEffect(() => {
    // Update selectedImage when adsImages changes
    setSelectedImage(adsImages[0]);
  }, [adsImages]);
  const changeMainImage = (image) => {
    setSelectedImage(image);
  };

  const showNextImage = () => {
    const currentIndex = adsImages.indexOf(selectedImage);
    const nextIndex = (currentIndex + 1) % adsImages.length;
    setSelectedImage(adsImages[nextIndex]);

    if (nextIndex >= visibleImagesStartIndex + 7 || nextIndex === 0) {
      setVisibleImagesStartIndex(Math.max(0, nextIndex - 6));
    }
  };

  const showPrevImage = () => {
    const currentIndex = adsImages.indexOf(selectedImage);
    const prevIndex =
      currentIndex === 0 ? adsImages.length - 1 : currentIndex - 1;
    setSelectedImage(adsImages[prevIndex]);

    if (prevIndex < visibleImagesStartIndex) {
      setVisibleImagesStartIndex(Math.max(0, prevIndex));
    }
  };

  const visibleImages = adsImages.slice(
    visibleImagesStartIndex,
    visibleImagesStartIndex + 7
  );

  return (
    <section>
      <div className="w-full mb-4 md:w-full md:mb-6">
        <div className="sticky top-0 overflow-hidden">
          <div className="relative mb-6">
            <div className="absolute top-3 right-3">{children}</div>
            <div
              className="absolute left-3 top-1/2 transform -translate-y-1/2 z-10"
              onClick={showPrevImage}
            >
              <button type="button" className="rounded-full bg-white p-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={20}
                  height={20}
                  viewBox="0 0 16 16"
                  style={{
                    transform: "rotate(90deg)",
                    verticalAlign: "middle",
                  }}
                >
                  <path
                    fill="currentColor"
                    d="M8 8.586l3.293-3.293a1 1 0 0 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 1.414-1.414L8 8.586z"
                  />
                </svg>
              </button>
            </div>
            <div className="w-full h-full md:h-[36rem] bg-slate-200 rounded-md">
              <img
                className="w-full h-full rounded-md object-contain"
                src={selectedImage}
                alt="selected_ads_image"
              />
            </div>

            <div
              className="absolute bottom-0 mb-4 ml-2 bg-secondary bg-opacity-75 rounded-full px-3 py-1 text-white 
              lg:right-0 lg:left-auto lg:mr-4"
            >
              {`${visibleImages.indexOf(selectedImage) + 1} ${t("of")} ${
                adsImages.length
              } ${t("photos")}`}
            </div>

            <div
              className="absolute right-3 top-1/2 transform -translate-y-1/2 z-10 "
              onClick={showNextImage}
            >
              <button type="button" className="rounded-full bg-white p-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={20}
                  height={20}
                  viewBox="0 0 16 16"
                  style={{
                    transform: "rotate(-90deg)",
                    verticalAlign: "middle",
                  }}
                >
                  <path
                    fill="currentColor"
                    d="M8 8.586l3.293-3.293a1 1 0 0 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 1.414-1.414L8 8.586z"
                  />
                </svg>
              </button>
            </div>
          </div>
          <div className="flex-nowrap hidden mx-2 lg:flex">
            {visibleImages?.map((image, index) => (
              <div key={index} className={`w-1/7 sm:w-1/7 mx-2 relative`}>
                <div
                  className="flex w-40 h-full max-h-28"
                  onClick={() => changeMainImage(image)}
                >
                  <img
                    className={`object-cover w-full h-full rounded-md cursor-pointer ${
                      selectedImage === image ? "border-2 border-primary" : ""
                    }`}
                    src={image}
                    alt="ads subImages"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Carousel;
