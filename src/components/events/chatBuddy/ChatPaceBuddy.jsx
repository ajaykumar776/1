import React, { useState } from "react";
import cancelIcon from "assets/icons/cancelIcon.svg";
import useModalScrollLock from "hooks/useModalScrollLock";

const ChatPaceBuddy = ({ isopen, onClose, activeEvent }) => {
  const [contentHide, setContentHide] = useState(true);

  setTimeout(() => {
    setContentHide(false);
  }, 3000);

  useModalScrollLock(isopen);
  const prompts = [
    {
      text: "Give an example prompt that the user can use",
      icon: "📝",
    },
    {
      text: "Suggest a conversation starter for the user",
      icon: "💬",
    },
    {
      text: "Provide a helpful tip to begin chatting",
      icon: "💡",
    },
    {
      text: "Suggest a conversation starter for the user",
      icon: "💬",
    },
  ];

  console.log("Active Event Buddy Link:", activeEvent?.buddyLink);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 transition-opacity ${
        isopen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="bg-[#F1F7FF] rounded-xl shadow-lg w-full m-2 md:m-4  max-w-[805px] max-h-[90vh] md:max-h-[80vh]  relative ">
        <div className="bg-gradient-to-b from-[#034870] to-[#042754] py-4 justify-between flex items-center px-5 rounded-t-xl">
          <h2 className="text-[#FAFAFA] text-[24px] leading-[135%] font-normal">
            The <span className="font-bold"> PACE</span> Buddy
          </h2>
          <button
            onClick={onClose}
            className=" text-gray-500 hover:text-black text-lg bg-white shadow-sm p-1 rounded-full"
          >
            <img src={cancelIcon} alt="Close" className="w-5 h-5" />
          </button>
        </div>

        <div className="p-2">
          {contentHide && (
            <div>
              <div className="text-left space-y-2">
                <h2 className="bg-gradient-to-br from-[#699CFF] to-[#1560D0] text-transparent bg-clip-text text-[28px] font-bold">
                  Hi there, Action taker!
                </h2>
                <h3 className="bg-gradient-to-br from-[#699CFF] to-[#1560D0] text-transparent bg-clip-text text-[28px] font-light">
                  What would you like to know
                </h3>
                <p className="text-[#282525] text-sm">
                  Use as this to find all your answers about PACE!
                </p>
              </div>

              <div className="grid grid-cols-4 gap-x-4 my-5">
                {prompts.map(({ text, icon }, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-start justify-between border border-[#E0E0E0] text-left rounded-xl space-y-3 p-4"
                  >
                    <h2 className="text-[#2E2B2B] text-sm">{text}</h2>
                    <span className="text-[#699CFF] text-lg">{icon}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {contentHide ? (
            <div className=" bg-[#F1F7FF] h-full ">
              <iframe
                src={
                  activeEvent?.buddyLink || "https://aitools.qlarmy.com/pace-buddy/day1"
                }
                className="w-full h-[200px]"
                frameborder="0"
              ></iframe>
            </div>
          ) : (
            <div className=" bg-[#F1F7FF] h-[500px]">
              <iframe
                src={
                  activeEvent?.buddyLink || "https://aitools.qlarmy.com/pace-buddy/day1"
                }
                className="w-full h-full"
                frameborder="0"
              ></iframe>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatPaceBuddy;
