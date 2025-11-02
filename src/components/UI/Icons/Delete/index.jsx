import React from "react";

const Delete = ({ className }) => {
  return (
    <svg
      width={25}
      height={24}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M3.5 6H21.5"
        stroke="#A2B615"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 6V20C19.5 21 18.5 22 17.5 22H7.5C6.5 22 5.5 21 5.5 20V6"
        stroke="#A2B615"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 6V4C8.5 3 9.5 2 10.5 2H14.5C15.5 2 16.5 3 16.5 4V6"
        stroke="#A2B615"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 11V17"
        stroke="#A2B615"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 11V17"
        stroke="#A2B615"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Delete;
