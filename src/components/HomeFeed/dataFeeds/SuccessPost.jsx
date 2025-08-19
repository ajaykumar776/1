import React from "react";
import tickMark from "assets/icons/tickmarkIcon.png";
import Modal from "components/shared/Model";

const SuccessPostModal = ({ successModal, setSuccessModal ,onClose }) => {
  return (
    <Modal
      isOpen={successModal}
      onClose={() => { setSuccessModal(false); onClose(); }}
      maxWidth="345px"
      isCross={false}
    >
      <div className="text-center flex justify-center items-center flex-col p-3 md:p-6">
        <img
          src={tickMark}
          alt="cancelNoteImg"
          className="w-[80px] h-[80px] object-contain rounded-lg mb-4"
        />

        <div className="text-[16px] md:text-[18px] font-bold leading-[135%] mb-4">
          Your post was successfully uploaded
        </div>
        <div className="w-full space-y-4">
          <button
            onClick={() => { setSuccessModal(false); onClose(); }}
            className="bg-[#141414] border  border-[#141414] w-full rounded-lg text-white py-2 text-[14px] md:text-[16px] font-medium"
          >
            Go to my Feed
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default SuccessPostModal;
