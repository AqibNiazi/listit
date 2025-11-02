// MessageSideButton.js
import React from "react";

const MessageSideButton = ({
  chat,
  index,
  handleSpecificClick,
  selectedChatIndex,
}) => {
  return (
    <button
      key={index}
      className={`flex flex-row items-center rounded-xl p-4 ${selectedChatIndex === index
        ? "bg-lightPrimary"
        : "hover:bg-lightPrimary"
        }`}
      onClick={() => handleSpecificClick(chat.to, chat.refid, chat, index)}
    >
      {chat.user[0]?.profilePicture ? (
        <img
          src={chat.user[0]?.profilePicture}
          className="flex bg-contain h-12 w-10 bg-indigo-200 rounded"
          alt="user"
        />
      ) : (
        <div className="flex items-center justify-center w-10 h-12 bg-primary rounded text-white">
          {chat.user[0]?.name.charAt(0)}
        </div>
      )}
      <div className="flex justify-between flex-grow ml-3">
        <div className="flex flex-col text-left">
          <p className="text-sm font-bold">
            {fetchSingleRecord(chat.ad, "title")?.value.length > 15
              ? fetchSingleRecord(chat.ad, "title")?.value.substring(0, 15) +
              "..."
              : fetchSingleRecord(chat.ad, "title")?.value}
          </p>
          <p className="text-sm font-medium whitespace-nowrap overflow-hidden overflow-ellipsis">
            {chat.user[0]?.name.length > 15
              ? chat.user[0]?.name.substring(0, 15) + "..."
              : chat.user[0]?.name}
          </p>
          <p className="text-xs font-normal">
            {chat?.lastchat[0]?.message.length > 15
              ? chat?.lastchat[0]?.message.substring(0, 15) + "..."
              : chat?.lastchat[0]?.message}
          </p>
        </div>
        <p className="text-xs font-normal whitespace-nowrap overflow-hidden overflow-ellipsis text-gray-400">
          {calculateTimeDifference(chat?.lastchat[0]?.messagetime)}
        </p>
      </div>
    </button>
  );
};

export default MessageSideButton;
