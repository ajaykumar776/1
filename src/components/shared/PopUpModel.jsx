import classNames from "classnames";
import React from "react";

const PopupModal = ({
  isOpen,
  onClose,
  image,
  title,
  text,
  buttonText,
  buttonOnClick,
  secondaryButtonText,
  secondaryButtonOnClick,
  backgroundColor, 
}) => {

  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div
        className={`rounded-[16px] mx-3 max-w-[408px] w-full p-[20px] md:p-[32px] relative flex flex-col justify-center items-center space-y-4 ${
          backgroundColor ? backgroundColor : "bg-white"
        }`}
      >
        {/* Image */}
        {image && (
          <div className="">
            <img
              src={image}
              alt="modal visual"
              className="w-[80px] h-[80px] rounded-lg"
            />
          </div>
        )}

        {/* Title */}
        {title && (
          <div className="text-[16px] md:text-[18px] font-bold leading-[135%]">
            {title}
          </div>
        )}

        {/* Text */}
        {text && (
          <p className="text-[#666666] text-[14px] md:text-[16px] font-normal leading-[24px] mb-4">
            {text}
          </p>
        )}

        {/* Buttons */}
        <div className="w-full space-y-2">
          {buttonText && buttonOnClick && (
            <button
              onClick={buttonOnClick}
              className="bg-[#141414] border border-[#141414] cursor-pointer rounded-[75px] text-white w-full py-2 flex justify-center items-center gap-x-2 text-[14px] md:text-[16px] font-medium"
            >
              {buttonText}
            </button>
          )}
          {secondaryButtonText && secondaryButtonOnClick && (
            <button
              onClick={secondaryButtonOnClick}
              
              className={classNames("border border-[#141414] cursor-pointer rounded-[75px] bg-transparent text-[#141414] w-full py-2 flex justify-center items-center gap-x-2 text-[14px] md:text-[16px] font-medium" ,{
                 ' !bg-white' : backgroundColor
              })}
            >
              {secondaryButtonText}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PopupModal;
