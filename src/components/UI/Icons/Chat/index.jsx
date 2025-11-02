import React from "react";

const Chat = ({ className }) => {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.5 12.5C2.5 12.942 2.6756 13.366 2.98816 13.6785C3.30072 13.9911 3.72464 14.1667 4.16667 14.1667H14.1667L17.5 17.5V4.16667C17.5 3.72464 17.3244 3.30072 17.0118 2.98816C16.6993 2.67559 16.2754 2.5 15.8333 2.5H4.16667C3.72464 2.5 3.30072 2.67559 2.98816 2.98816C2.6756 3.30072 2.5 3.72464 2.5 4.16667V12.5Z"
        stroke="#A2B615"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.1665 6.66406H14.1665"
        stroke="#A2B615"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.83317 10H14.1665"
        stroke="#A2B615"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Chat;
