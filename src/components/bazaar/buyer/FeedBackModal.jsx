import React, { useState } from "react";
import bgModal from "assets/images/bazaar/bgModal.svg";
import crosssy from "assets/icons/crossSymbol.png";
import feedBack from "assets/images/bazaar/feedBack.svg";
import SelectInput from "components/shared/SelectInput";
import useModalScrollLock from "hooks/useModalScrollLock";
import { OrderDealCreate } from "services/bazaarApi";
import { useNavigate } from "react-router-dom";
import { useToast } from "components/shared/ToastManager";

const FeedBackModal = ({ onClose, isOpen, data }) => {
    const [selectedOption, setSelectedOption] = useState("");
    const navigate = useNavigate();
    const showToast = useToast();
  
    useModalScrollLock(isOpen); // Lock scroll before early return
    if (!isOpen) return null;
  
    const handleSubmit = async () => {
      if (!selectedOption) return;
  
      const payload = {
        isCompleted: true,
        is_deal: selectedOption === "Yes",
      };
  
      try {
        await OrderDealCreate({ appointmentId: data._id, body: payload });
        showToast("Feedback submitted successfully.", "success");
        onClose();
      } catch (error) {
        console.error("Error submitting feedback:", error);
        showToast("Failed to submit feedback. Please try again.", "error");
      }
    };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-[20px] shadow-lg overflow-hidden min-w-[600px]">
        {/* Modal Header */}
        <div
          className="bg-cover bg-no-repeat flex justify-between items-center gap-x-10 p-5"
          style={{ backgroundImage: `url(${bgModal})` }}
        >
          <span className="text-[14px] md:text-[20px] font-semibold text-white">
            Feedback
          </span>
          <span
            className="bg-[#FFFFFF1A] p-2 rounded-full cursor-pointer"
            onClick={onClose}
          >
            <img src={crosssy} alt="Close" className="w-4 h-4" />
          </span>
        </div>

        {/* Modal Content */}
        <div className="p-5">
          <img
            src={feedBack}
            alt="Feedback"
            className="h-[180px] w-[219px] object-cover mx-auto"
          />

          <SelectInput
            label="Select an option"
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            options={[
              { label: "Yes", value: "Yes" },
              { label: "No", value: "No" },
            ]}
            placeholder="Select an option"
          />

          <div className="py-4">
            <button
              onClick={handleSubmit}
              className={` min-w-[200px]  font-semibold text-[14px] leading-[21px] rounded-lg px-4 py-2 mt-4 ${
                selectedOption
                  ? "bg-[#141414] text-white"
                  : " bg-[#E0E0E0] cursor-not-allowed"
              }`}
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedBackModal;
