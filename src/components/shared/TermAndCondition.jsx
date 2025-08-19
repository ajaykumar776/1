import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { udpateTermsAndCondition } from "services/user_api";
import { useNavigate } from "react-router-dom";
import { setTermsAccepted } from "@feature/slice/appSlice";
import { useToast } from "./ToastManager";

const Termsandconditions = () => {
  const { auth } = useSelector((state) => state.app);
  const showToast = useToast();
  const [isModalOpen, setIsModalOpen] = useState(!auth.terms_accepted);
  const [isChecked, setIsChecked] = useState(true);
  const [isError, setIsError] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleCheckboxChange = (e) => {
    setIsChecked(e.target.checked);
    setIsError(!e.target.checked);
  };

  const handleTermAndConditions = async () => {
    if (!isChecked) {
      setIsError(true);
      showToast("You must agree to the terms and conditions.", "error");
      return;
    }

    try {
      const response = await udpateTermsAndCondition({ terms_agreed: true });

      if (response.status === true) {
        setIsError(false);
        dispatch(setTermsAccepted(true));
        setIsModalOpen(false);
        navigate("/home");
        showToast("Terms accepted successfully!", "success");
      } else {
        showToast("Something went wrong. Please try again.", "error");
      }
    } catch (error) {
      console.error("API error:", error);
      showToast("An error occurred while accepting terms.", "error");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 h-full overflow-auto">
      <div className="px-2 py-4 relative text-center space-y-5 m-3 bg-white rounded-xl p-4 ">
        <h2 className="text-[16px] text-[#23262C] leading-[150%] font-semibold">
          Terms and Conditions
        </h2>

        <div className="flex justify-start items-center gap-3">
          <input
            type="checkbox"
            className="w-4 h-4 rounded border border-gray-400 
               checked:bg-[#23262C] checked:border-[#23262C] 
               checked:text-white accent-[#23262C] 
               focus:ring-0"
            onClick={handleCheckboxChange}
            defaultChecked={isChecked}
          />

          <h1 className=" text-[12px] sm:text-[14px] font-medium leading-[140%]">
            I agree to the{" "}
            <a
              href="/customers-documents?tab=termconditions"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer hover:underline text-[#094ED2]"
            >
              Terms of of Use and Privacy Policy
            </a>
          </h1>
        </div>

        {isError && (
          <p className="text-[12px] text-left text-[#C72C41] font-medium">
            Please tick the checkbox to proceed
          </p>
        )}

        <button
          className={`w-full border border-[#23262C] bg-[#23262C] text-white rounded-lg py-1 sm:py-1 ${
            isChecked ? "opacity-100" : "opacity-50 cursor-not-allowed"
          }`}
          disabled={!isChecked}
          onClick={handleTermAndConditions}
        >
          I agree
        </button>
      </div>
    </div>
  );
};

export default Termsandconditions;
