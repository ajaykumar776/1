import React from "react";
import cancelNoteImg from "../../assets/images/cancelNoteImg.svg";
import deleteNoteImg from "../../assets/images/deleteNoteImg.svg";


import classNames from "classnames";
import Modal from "components/shared/Model";

const ConfirmationCancelModal = ({ isOpen, onConfirm, onCancel, type = 'delete' }) => {
  return (
    <Modal isOpen={isOpen} onClose={onCancel} maxWidth="345px" isCross={false}>
      <div className="text-center flex justify-center items-center flex-col p-3 md:p-6">
        {type === 'delete' ? (
          <img
            src={deleteNoteImg}
            alt="cancelNoteImg"
            className="w-[80px] h-[80px] rounded-lg mb-4"
          />
        ) : (
          <img
            src={cancelNoteImg}
            alt="cancelNoteImg"
            className="w-[80px] h-[80px] rounded-lg mb-4"
          />

        )}



        <div className="text-[16px] md:text-[18px] font-bold leading-[135%] mb-4">
          Are you sure you want to {type === 'delete' ? 'delete' : 'cancel'} this note?
        </div>
        <div className="w-full space-y-4">
          <button
            onClick={onConfirm}
            className="bg-[#141414] border  border-[#141414] w-full rounded-[75px] text-white py-2 text-[14px] md:text-[16px] font-medium"
          >
            Yes, {type === 'delete' ? 'Delete' : 'Cancel'}
          </button>
          <button
            onClick={onCancel}
            className={classNames(
              "border border-[#141414] rounded-[75px] bg-transparent text-[#141414] w-full py-2 text-[14px] md:text-[16px] font-medium"
            )}
          >
            Continue Editing
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmationCancelModal;
