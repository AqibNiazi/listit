import React, { useRef, useEffect, useCallback, useState } from "react";

const Card = ({ children, className, closeModel }) => {
  const modalRef = useRef();
  const handleOutsideClick = useCallback(
    (event) => {
      if (
        closeModel &&
        modalRef.current &&
        !modalRef.current.contains(event.target)
      ) {
        closeModel();
      }
    },
    [closeModel]
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [closeModel, handleOutsideClick]);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 767);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 767);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {isMobile ? (
        <section className="fixed inset-0 flex items-center justify-center bg-white z-20">
          <div
            ref={modalRef}
            className={`w-full max-w-lg bg-white shadow ${className}`}
          >
            {children}
          </div>
        </section>
      ) : (
        <section className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-20">
          <div
            ref={modalRef}
            className={`w-full max-w-lg bg-white shadow ${className}`}
          >
            {children}
          </div>
        </section>
      )}
    </>
  );
};

export default Card;
