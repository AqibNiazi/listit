import React from "react";

const SteeringWheel = ({ className }) => {
  return (
    <svg
      viewBox="0 0 20 21"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 17.5859C14.1421 17.5859 17.5 14.2281 17.5 10.0859C17.5 5.9438 14.1421 2.58594 10 2.58594C5.85786 2.58594 2.5 5.9438 2.5 10.0859C2.5 14.2281 5.85786 17.5859 10 17.5859Z"
        stroke="#A2B615"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.0002 11.7552C10.9206 11.7552 11.6668 11.009 11.6668 10.0885C11.6668 9.16807 10.9206 8.42188 10.0002 8.42188C9.07969 8.42188 8.3335 9.16807 8.3335 10.0885C8.3335 11.009 9.07969 11.7552 10.0002 11.7552Z"
        stroke="#A2B615"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 11.75V17.5833"
        stroke="#A2B615"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.3335 10.0885L2.7085 8.42188"
        stroke="#A2B615"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.6665 10.0885L17.2915 8.42188"
        stroke="#A2B615"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default SteeringWheel;
