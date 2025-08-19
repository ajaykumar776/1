import React from "react";
import Modal from "components/shared/Model"; // assuming the Modal component is available
import crossIcon from "assets/icons/cancelIcon.svg"; // assuming the cross icon is available

const UpgradeConnect = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} isCross={false} maxWidth="600px">
      <div className=" md:min-w-[600px] ">
        <div className="flex justify-between items-center border-b bg-[#2D63DD] border-[#EBEBEB] px-5 py-4">
          <h2 className="text-[20px] text-white font-semibold">
            Upgrade to Connect
          </h2>
          <img
            src={crossIcon}
            alt="Close"
            className="cursor-pointer bg-white rounded-full p-1 hover:scale-110"
            onClick={onClose}
          />
        </div>

        <div className="px-10 py-5">
          <p className="text-[16px] font-medium text-left">
            Please confirm if you like our Customer Support team to reach out to
            you for a program upgrade?
          </p>

          <div className=" flex flex-col sm:flex-row justify-center mt-10 gap-4">
            <button
              onClick={onClose}
              className="border border-[#141414] bg-white rounded-md w-full py-2"
            >
              No, go back
            </button>
            <button
              onClick={onClose}
              className="border bg-[#141414] text-white rounded-md w-full py-2"
            >
              Yes, continue
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default UpgradeConnect;
