import React, { useState } from "react";
import crossSymbol from "../../assets/icons/crossSymbol.png";
import successImg from '../../assets/images/successImg.svg';

const SuccessOnboard = ({showSuccessModal , setShowSuccessModal}) => {

  const handleClose = () => {
    setShowSuccessModal(false);
  };

  if (!showSuccessModal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 h-full"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-lg w-full max-w-[500px] m-2 lg:max-w-[750px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Close Button */}
        <div className="bg-[#FBF7EF] py-6 px-5 flex justify-between items-center text-[#141414]">
          <span className="text-[16px] leading-[17px] font-bold">You’re all set! 👍</span>
        <span className="border rounded-lg p-1">
        <img
            onClick={handleClose}
            src={crossSymbol}
            alt="Close"
            className="cursor-pointer w-[15px] h-[15px] object-contain "
          />
        </span>
        </div>

        {/* Content Section */}
        <div className="text-[#1C1B1D] px-5 py-4">
          <img
            src={successImg}
            alt="Success"
            className="w-full max-w-[400px] mx-auto mb-6 object-contain "
          />
          
          {/* Content Text */}
          <div className="flex justify-center items-center flex-col pb-10">
            <h2 className="text-[24px] sm:text-[28px] leading-[33px] font-bold text-center mb-2">
              You're In! Let's Make Magic!
            </h2>
            <h3 className="text-[14px] sm:text-[16px] leading-[24px] text-center text-[#666666]">
              You have successfully logged in to the QL One app
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessOnboard;
