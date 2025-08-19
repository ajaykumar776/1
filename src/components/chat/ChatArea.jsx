import React from "react";
import moment from "moment";
import TickIcon from "assets/IconComponents/TickIcon";
import sendIcon from '../../assets/icons/sendIcon.svg'

const ChatArea = ({ groupedMessages, getColor, today, yesterday, chatbg }) => {
  return (
    <div
      className="p-3 bg-center relative bg-no-repeat h-[88vh] flex flex-col justify-between"
      style={{ backgroundImage: `url(${chatbg})` }}
    >
      {/* Profile Header */}
      <div className="flex items-center justify-between absolute top-0 px-5 py-3 left-0 right-0 bg-white border-b">
        <div className="flex items-center gap-x-3">
          <img
            src="https://picsum.photos/512"
            alt="User's avatar"
            className="w-12 h-12 rounded-full border"
          />
          <div className="text-left">
            <h1 className="text-[14px] md:text-base font-semibold leading-[20px]">John Doe</h1>
            <p className="text-[#8F8F8F] text-[12px] md:text-[14px] font-normal">
              Business Name
            </p>
          </div>
        </div>
        <div className="text-[#5278FF] text-[14px] md:text-base font-semibold cursor-pointer">
          View Profile
        </div>
      </div>
      <div className="absolute bottom-4 left-4 right-4 flex items-center gap-x-3">
        <div className="bg-white flex items-center p-3 w-full border rounded-xl">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 outline-none bg-transparent"
          />
          <button type="button">
            <img
              src={sendIcon}
              alt="Send"
              className="w-6 h-6"
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatArea;
