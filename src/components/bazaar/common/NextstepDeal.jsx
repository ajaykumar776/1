import React, { useState } from "react";
import bgModal from "assets/images/bazaar/bgModal.svg";
import DealImg from "assets/images/bazaar/DealImg.svg";
import SelectInput from "components/shared/SelectInput";
import cx from "classnames";
import { useToast } from "components/shared/ToastManager";
import { OrderDealCreate, updateOrderStatus } from "services/bazaarApi";
import useDisableScroll from "components/shared/useDisableScroll";

const NextstepDeal = ({ isopen, data, onClose, onSuccess }) => {
  const showToast = useToast();
  const [selected, setSelected] = useState("");
  const [feedSuccess, setFeedSuccess] = useState(false);

  const selectedOption = [
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
  ];

  const handleProgramChange = (event) => {
    setSelected(event.target.value);
  };

  const handleSubmit = async () => {
    if (!selected || !data?._id) return;

    const payload = {
      isCompleted: true,
      is_deal: selected === "yes",
    };

    try {
      await OrderDealCreate({ appointmentId: data._id, body: payload });
      const dealStatus = payload.is_deal ? "Created" : "Cancelled";
      showToast(`Order ${dealStatus} successfully.`, "success");
      setFeedSuccess(true); // Trigger feedback confirmation
    } catch (error) {
      console.error("Error submitting feedback:", error);
      showToast("Failed to submit feedback. Please try again.", "error");
    }
  };

  const handleFeedbackClose = () => {
    setFeedSuccess(false);
    onClose?.();
    onSuccess?.();
  };

    useDisableScroll(isopen);
  if (!isopen) return null;

  return (
    <>
      {
        !feedSuccess &&
        <div
        className={cx(
          "fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50" , {
            "!hidden": feedSuccess
          }
        )}
       
      >
        <div
          className="max-w-[605px]  w-full bg-white rounded-[20px] !overflow-hidden shadow-lg m-5"
          
        >
          <div
            className="bg-cover bg-no-repeat text-white text-left p-3 sm:p-5 text-[16px] overflow-hidden md:text-[20px] font-semibold"
            style={{ backgroundImage: `url(${bgModal})` }}
          >
            Ready to take the next step and seal the deal?
          </div>

          <div className=" p-2 sm:p-5 flex flex-col items-center space-y-5">
            <img src={DealImg} alt="Deal" className="h-[180px] object-contain w-[219px]" />
            <p className="text-[12px] md:text-[14px] text-center sm:mx-10 my-5">
              Your input helps make QL One Bazaar better for everyone. These
              questions are quick - we know you are busy!
            </p>

            <div className="w-[90%] mx-auto">
              <h2 className="font-medium text-sm text-left mb-3 "> Are you going ahead with the deal? <span className="text-red-500">*</span></h2> 
              <SelectInput
                placeholder="Select Yes or No"
                options={selectedOption}
                value={selected}
                onChange={handleProgramChange}
                className="w-full h-[40px] sm:h-[54px]"
              />
            </div>
          </div>

          <div className="border-t py-7 flex justify-center">
            <button
              onClick={handleSubmit}
              disabled={!selected}
              className={`min-w-[256px] py-2 rounded-lg h-[50px] text-[14px] md:text-[18px] font-medium transition ${
                selected
                  ? "bg-black text-white"
                  : "bg-[#E0E0E0] text-[#8F8F8F]"
              }`}
            >
              Submit
            </button>
          </div>
        </div>
      </div>
      }

      {feedSuccess && (
        <FeedbackSubmitted onClose={handleFeedbackClose} setFeedSuccess= {()=>{setFeedSuccess(true)}} />
      )}
    </>
  );
};

export default NextstepDeal;

export const FeedbackSubmitted = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="max-w-[605px] md:min-w-[500px] bg-white rounded-[20px] overflow-hidden shadow-lg m-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="bg-cover bg-no-repeat text-white text-left p-5 text-[14px] md:text-[20px] overflow-hidden font-semibold"
          style={{ backgroundImage: `url(${bgModal})` }}
        >
          Feedback submitted succesfully
        </div>

        <div className="p-5 flex flex-col items-center space-y-5">
          <img src={DealImg} alt="DealImg" className="object-contain" />
          <p className="text-sm md:text-base text-center">
           Thank you for your feedback
          </p>
        </div>

        <div className="border-t py-3 flex justify-center">
          <button
            onClick={onClose}
            className="bg-black text-white text-sm md:text-lg font-medium min-w-[256px] py-2 rounded-lg"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};
