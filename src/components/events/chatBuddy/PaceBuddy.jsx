import React, { useEffect, useState } from "react";
import cancelIcon from "assets/icons/cancelIcon.svg";
import chatBuddyIcon from "assets/icons/chatbuddyIcon.svg";
import ChatMessages from "assets/icons/chatmessageIcon.svg";
import ChatPaceBuddy from "./ChatPaceBuddy";
import cx from "classnames";
import ArrowRight from "assets/IconComponents/ArrowRight";
import chatImg from "assets/icons/event/chatIcon.svg";

const PaceBuddy = ({ showChatBuddy, onClose, cardItem, activeEvent }) => {
  const [showBuddy, setShowBuddy] = useState(false);


  const lockScroll = (!cardItem && showChatBuddy) || showBuddy; // overlay OR chat
  useEffect(() => {
    if (lockScroll) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lockScroll]);

  return (
    <>
      {cardItem ? (
        <div className="bg-[#FFB5471A] rounded-lg p-4 m-3 md:m-5 flex flex-col md:flex-row justify-between items-center shadow-sm h-full md:h-[184px] gap-y-3">
          <div className="flex items-center gap-5 lg:gap-x-20 flex-1">
            <img src={chatImg} alt="Chat Icon" className="md:block hidden" />
            <div className="  md:text-left ">
              <div className="flex items-center md:justify-start justify-center gap-2">
                <svg
                  width="29"
                  height="28"
                  viewBox="0 0 29 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4.98714 21H6.15381H7.32048V25.7612L13.2716 21H14.3205H18.9871C20.274 21 21.3205 19.9535 21.3205 18.6667V9.33333C21.3205 8.0465 20.274 7 18.9871 7H4.98714C3.70031 7 2.65381 8.0465 2.65381 9.33333V18.6667C2.65381 19.9535 3.70031 21 4.98714 21Z"
                    fill="#141414"
                  />
                  <path
                    d="M23.6536 2.3335H22.487H20.1513H10.8203H9.65365C8.36681 2.3335 7.32031 3.38 7.32031 4.66683H10.8203H19.6706H21.3203C22.6071 4.66683 23.6536 5.71333 23.6536 7.00016V8.64983V12.8335V16.3335C24.9405 16.3335 25.987 15.287 25.987 14.0002V12.8335V8.16683V5.8335V4.66683C25.987 3.38 24.9405 2.3335 23.6536 2.3335Z"
                    fill="#141414"
                  />
                </svg>
                <h2 className=" text-[18px] md:text-[24px] leading-[135%] font-semibold ">
                  {" "}
                  Your PACE Buddy
                </h2>
              </div>
              <p className="md:w-[80%] mt-2 text-sm md:text-base">
                Your PACE Buddy is here to give you quick, clear answers about
                anything PACE-related.
              </p>
            </div>
          </div>

          <div>
            <button
              onClick={() => {
                setShowBuddy(true);
              }}
              className=" min-w-[212px] shrink-0 flex justify-center items-center bg-gradient-to-t from-[#EF9A19]  to-[#FFC938] h-[45px] md:h-[54px] p-2 rounded-[14px] w-full text-[#000000] font-bold  border-[1.5px] border-[#FFFFFF66]"
            >
              <span className=" text-sm md:text-base font-semibold">
                {" "}
                Start chatting
              </span>
              <ArrowRight color="#000000" width="28" height="28" />
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 transition-opacity ${
            showChatBuddy ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <div
            className={cx(
              "bg-white rounded-xl shadow-lg w-full m-4  max-w-[559px] p-6 relative space-y-2 md:space-y-4 ",
              {
                hidden: showBuddy,
              }
            )}
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-gray-500 hover:text-black text-lg bg-white shadow-sm"
            >
              <img src={cancelIcon} alt="Close" className="w-5 h-5" loading="lazy" />
            </button>
            <img src={chatBuddyIcon} alt="ChatBuddy" className=" mx-auto " loading="lazy" />
            <h2 className="text-[18px] md:text-2xl font-bold mb-4 leading-[32px]">
              Chat Buddy
            </h2>
            <p className="text-[14px] md:text-xl text-[#8F8F8F] md:leading-[32px] font-medium tracking-wide ">
              Got questions about the PACE Program? I’ve got the answers. Let's
              chat to give you all the details you need
            </p>

            <button
              onClick={() => {
                setShowBuddy(true);
              }}
              className="bg-gradient-to-r from-[#EF9A19] to-[#FFC938] flex w-full justify-center items-center gap-5 h-[50px] md:h-[68px] font-semibold rounded-[14px] text-[18px] md:text-[24px] leading-[32px] "
            >
              <img src={ChatMessages} alt="ChatMessages" />
              Start chat now
            </button>
          </div>
        </div>
      )}

      {showBuddy && (
        <ChatPaceBuddy
          isopen={showBuddy}
          activeEvent={activeEvent}
          onClose={() => {
            setShowBuddy(false);
            if (onClose) onClose();
          }}
          
        />
      )}
    </>
  );
};

export default PaceBuddy;
