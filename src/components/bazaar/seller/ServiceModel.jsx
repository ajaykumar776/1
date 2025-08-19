import React from "react";
import DealImg from "assets/images/nodelete.svg";
import deactiveImg from "assets/images/deactiveImg.svg";
import bgModal from "assets/images/bgDelete.svg";
import useModalScrollLock from "hooks/useModalScrollLock";
import { useToast } from "components/shared/ToastManager";
import { deleteMyService } from "services/bazaarApi";


export const DeleteModel = ({
  setIsDelete,
  isDelete,
  serviceId,
  actioHandler,
  setServices,
}) => {
  useModalScrollLock(isDelete);
  const showToast = useToast();

  const handleDelete = async () => {
    try {
      const res = await deleteMyService(serviceId);
      if (res?.status) {
        setServices((prev) => prev.filter((item) => item._id !== serviceId));
        showToast("Service deleted successfully", "success");
        setIsDelete(false);
        actioHandler();
      } else {
        showToast(res.message || "Failed to delete", "error");
      }
    } catch (err) {
      console.error("Delete Error:", err);
      showToast("Error deleting service", "error");
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      onClick={() => setIsDelete(false)}
    >
      <div
        className="bg-white rounded-[20px] overflow-hidden shadow-lg m-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="bg-cover bg-no-repeat flex justify-between items-center p-5"
          style={{ backgroundImage: `url(${bgModal})` }}
        >
          <span className="text-sm md:text-xl font-semibold">
            Congratulations on Adding Your First Service!
          </span>
          <span
            onClick={() => setIsDelete(false)}
            className="bg-[#FFFFFF80] p-2 rounded-full cursor-pointer"
          >
            {/* <img src={crosssy} alt="Close" className="w-4 h-4" /> */}
            <svg
              width="16"
              height="17"
              viewBox="0 0 16 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.28516 13.9895L13.7131 2.56096"
                stroke="#141414"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M13.7137 13.9899L2.28516 2.56201"
                stroke="#141414"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

          </span>
        </div>

        <div className="p-5 flex flex-col items-center space-y-5">
          <img
            src={DealImg}
            alt="Delete Confirm"
            className="object-contain h-[100px] md:h-full"
          />
          <p className="text-sm md:text-base font-medium text-center mx-10">
            Your listing won’t be visible to buyers on QL One Bazaar. Continue?
          </p>
          <button
            onClick={handleDelete}
            className="bg-black text-white rounded-lg py-2 px-16 text-lg font-semibold min-w-[296px]"
          >
            Yes, delete
          </button>
          <button
            onClick={() => setIsDelete(false)}
            className="border border-black rounded-lg py-2 px-16 text-lg font-semibold min-w-[296px]"
          >
            No, go back
          </button>
        </div>
      </div>
    </div>
  );
};

export const StatusModel = ({ isDelete, setstatusModal, onConfirm }) => {
  useModalScrollLock(isDelete);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      onClick={() => setstatusModal(false)}
    >
      <div
        className="bg-white rounded-[20px] overflow-hidden shadow-lg m-5 max-w-[605px] w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="bg-cover bg-no-repeat flex justify-between items-center p-5  font-semibold text-[18px]"
          style={{ backgroundImage: `url(${bgModal})` }}
        >
          <span>Are you sure you want to deactivate your listing?</span>
          <span
            onClick={() => setstatusModal(false)}
            className="bg-[#FFFFFF80] p-2 rounded-full cursor-pointer"
          >
            {/* <img src={crosssy} alt="Close" className="w-4 h-4" /> */}
            <svg
              width="16"
              height="17"
              viewBox="0 0 16 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.28516 13.9895L13.7131 2.56096"
                stroke="#141414"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M13.7137 13.9899L2.28516 2.56201"
                stroke="#141414"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        {/* Body */}
        <div className="p-5 flex flex-col items-center space-y-5">
          <img
            src={deactiveImg}
            alt="Deactivate"
            className="object-contain h-[100px]"
          />
          <p className="text-center text-sm md:text-base font-medium mx-5 leading-[140%]">
            Your listing won’t be visible to buyers on QL One Bazaar. Continue?
          </p>

          <button
            onClick={onConfirm}
            className="bg-black text-white rounded-lg py-2 px-10 text-base font-semibold min-w-[280px]"
          >
            Yes, deactivate
          </button>
          <button
            onClick={() => setstatusModal(false)}
            className="border border-black rounded-lg py-2 px-10 text-base font-semibold min-w-[280px]"
          >
            No, go back
          </button>
        </div>
      </div>
    </div>
  );
};
