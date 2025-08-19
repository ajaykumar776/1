import React from "react";
import deleteIcon from "assets/icons/deleteIcon.svg";

const ConfirmationModal = ({ show, onClose, onConfirm }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg p-8 shadow-lg text-center border border-[#EBEBEB] max-w-[400px] w-full space-y-4">
        <div className="text-[#141414] text-[18px] font-bold">
          Discard Draft
        </div>

        <img
          src={deleteIcon}
          alt="deleteIcon"
          className="object-contain mx-auto"
        />
        <div className="text-[14px] text-[#525252] font-normal">
          If you choose to discard now, your draft will be permanently deleted.
        </div>

        <button
          onClick={onConfirm}
          className="bg-[#141414] rounded-[8px] flex justify-center items-center text-white text-[14px] font-bold w-full py-4 mt-4"
        >
          Discard Now
        </button>

        <button
          onClick={onClose}
          className="border border-[#141414] rounded-[8px] flex justify-center items-center text-[#141414] text-[14px] font-bold w-full py-4 mt-2"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default ConfirmationModal;
