import React from "react";
import DealImg from "assets/images/bazaar/DealImg.svg";
import bgModal from "assets/images/bazaar/bgModal.svg";
import { useNavigate } from "react-router-dom";

const PublishModel = ({ isPublish, setIsPublish, actionType }) => {
  const navigate = useNavigate();

  const title =
    actionType === "update"
      ? "Your service has been updated successfully!"
      : actionType === "draft"
      ? "Your service has been saved as draft!"
      : "Congratulations on Adding Your Service!";

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      // onClick={() => setIsPublish(false)}
    >
      <div
        className="max-w-[605px] bg-white rounded-[20px] md:min-w-[500px]  overflow-hidden shadow-[8px_8px_20px_0px_rgba(28,28,28,0.05)] m-5"
        // onClick={(e) => e.stopPropagation()}
      >
        <div
          className="bg-cover bg-no-repeat text-[14px] md:text-[20px] font-semibold leading-[100%] text-white flex justify-between items-center gap-x-10 p-5"
          style={{ backgroundImage: `url(${bgModal})` }}
        >
          <span>{title}</span>
          {/* <span
            onClick={() => setIsPublish(false)}
            className="bg-[#FFFFFF1A] p-2 rounded-full cursor-pointer"
          >
            <img src={crosssy} alt="Close" className="w-4 h-4" />
          </span> */}
        </div>

        <div className="p-5 flex justify-center items-center flex-col space-y-5">
          <img
            src={DealImg}
            alt="Deal"
            className="object-contain h-[100px] md:h-full"
          />
          <p className="md:text-[16px] text-[14px] leading-[140%] font-medium mx-10">
            You’re all set!
          </p>
          <button
            onClick={() => navigate("/seller/service")}
            className="bg-black text-white rounded-lg py-2 px-16 text-[18px] font-semibold"
          >
            Go to my services
          </button>
        </div>
      </div>
    </div>
  );
};

export default PublishModel;
