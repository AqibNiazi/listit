import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { Link } from "react-router-dom";

const FloatingWhatsAppIcon = ({ isMobile, className }) => {
  return (
    <Link
      to="https://wa.me/971561387755"
      target="_blank"
      rel="noopener noreferrer"
      className={`${isMobile ? className : "fixed bottom-10 right-10 z-50"}`}
    >
      <LazyLoadImage
        src="https://www.pioneerauctions.ae/assets_user//new/images/whatapplogo.webp"
        alt="WhatsApp Icon"
        className="w-12 h-12"
      />
    </Link>
  );
};

export default FloatingWhatsAppIcon;
