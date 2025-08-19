import React from "react";
import guidelinesImg from "assets/images/guidelinesImg.png";
import useModalScrollLock from "hooks/useModalScrollLock";

const GuidelinesModal = ({
  showGuidelines,
  setShowGuidelines,
  tags,
  handleDirect,
}) => {
  useModalScrollLock(showGuidelines);

  const handleClose = () => setShowGuidelines(false);

  if (!showGuidelines) return null;

  return (
    <div className="relative" onClick={handleClose}>
      <div
        className="fixed inset-0 !z-50 md:z-10 flex items-center justify-center backdrop-blur-sm"
        style={{ backdropFilter: showGuidelines ? "blur(5px)" : "none" }}
        onClick={(e) => {
          if (e.target.classList.contains("fixed")) {
            handleClose();
          }
        }}
      >
        <div className="bg-white relative md:rounded-lg shadow-lg text-center border border-[#EBEBEB] h-full md:h-auto md:max-h-[90vh] w-full md:w-auto md:max-w-[672px] xl:w-[670px] overflow-y-scroll xl:max-w-[627px]">
          <div className="">
            <img
              src={guidelinesImg}
              alt="guidelinesImg"
              className="object-cover -mt-2 w-full rounded-t-lg"
            />
          </div>

          <div className="p-3 text-left">
            <div className="flex items-center justify-between">
              <h2 className="text-[20px]  font-semibold leading-[100%]">
                Welcome to QL One! 🥳
              </h2>
              <button
                onClick={handleClose}
                className="bg-[#141414] text-white rounded-full px-6 py-2 mt-2 font-semibold text-[14px] "
              >
                Go to your Feed
              </button>
            </div>
            <div className="font-normal text-sm md:text-base leading-[135%] space-y-3 my-1">
              <h1>Hey there 👋</h1>
              <p>
                Every thriving community needs a platform...to connect,
                collaborate, brainstorm, seek support and GROW!
              </p>
              <p>
                That's what Connext is all about! Join and create an impactful
                growth story with the support of others
              </p>
            </div>
            <div className="w-[70%] xl:w-[50%]">
              <h2 className="text-base md:text-[18px] font-bold pt-2">
                Things to do:
              </h2>
              <ul className="list-disc text-base font-normal leading-[135%] text-[#5278FF] pl-5 marker:text-black my-1 space-y-1">
                {tags?.map((tag, index) => (
                  <li
                    key={index}
                    onClick={() => handleDirect(tag)}
                    className="cursor-pointer"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <div className="font-normal text-sm md:text-base leading-[135%] my-1 pt-2">
              <div className="space-y-1">
                <p>
                  Jump right in, start engaging, and make your mark in this
                  community. Your
                </p>
                <p>
                  entrepreneurial journey just got a whole lot more exciting!
                </p>
              </div>

              <div className="mt-1">See you on the inside 🥳</div>
              <div className="mb-1">QL One Team</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuidelinesModal;

