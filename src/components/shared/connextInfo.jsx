import React, { useState } from "react";
import conmextInfoimg from "../../assets/icons/connextInfo.svg";
import closeIcon from "../../assets/icons/infoCloseIcon.svg";

const ConnextInfo = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <div>
      <button onClick={openModal}>Open</button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-end  z-50">
          <div className="bg-white px-4 h-[56px] mt-14 mr-14 shadow-lg border border-[#FBFBFB] rounded-[16px] flex justify-center gap-x-5 items-center">
            <img src={conmextInfoimg} alt="conmextInfoimg" />
            <div className="text-[#28292A] font-medium leading-[22px]">
              Hang tight, client makes the first move!
            </div>

            <img
              src={closeIcon}
              alt="closeImg"
              className="cursor-pointer"
              onClick={closeModal}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ConnextInfo;
