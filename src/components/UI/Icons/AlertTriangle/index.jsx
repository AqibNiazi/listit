import React from "react";

const AlertTriangle = ({ className, strokeWidth, strokeColor }) => {
  return (
    <svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M21.73 17.9983L13.73 3.99827C13.5556 3.69048 13.3026 3.43446 12.9969 3.25634C12.6912 3.07822 12.3438 2.98437 11.99 2.98438C11.6362 2.98437 11.2888 3.07822 10.9831 3.25634C10.6774 3.43446 10.4244 3.69048 10.25 3.99827L2.25 17.9983C2.07368 18.3036 1.98123 18.6502 1.98201 19.0028C1.98279 19.3554 2.07678 19.7015 2.25444 20.0061C2.43211 20.3107 2.68715 20.5629 2.99369 20.7371C3.30024 20.9113 3.64741 21.0014 4 20.9983H20C20.3509 20.9979 20.6955 20.9052 20.9993 20.7296C21.303 20.5539 21.5552 20.3014 21.7305 19.9974C21.9058 19.6934 21.998 19.3487 21.9979 18.9978C21.9979 18.6469 21.9054 18.3022 21.73 17.9983Z"
        stroke="#A2B615"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 9V13"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 17H12.01"
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default AlertTriangle;
