import React from "react";

const Globe = ({ className }) => {
  return (
    <svg
      width={20}
      height={21}
      viewBox="0 0 20 21"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9.99984 18.737C14.6022 18.737 18.3332 15.006 18.3332 10.4036C18.3332 5.80127 14.6022 2.07031 9.99984 2.07031C5.39746 2.07031 1.6665 5.80127 1.6665 10.4036C1.6665 15.006 5.39746 18.737 9.99984 18.737Z"
        stroke="#A2B615"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.6665 10.4062H18.3332"
        stroke="#A2B615"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.99984 2.07031C12.0842 4.35227 13.2688 7.31367 13.3332 10.4036C13.2688 13.4936 12.0842 16.455 9.99984 18.737C7.91544 16.455 6.73088 13.4936 6.6665 10.4036C6.73088 7.31367 7.91544 4.35227 9.99984 2.07031Z"
        stroke="#A2B615"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Globe;
