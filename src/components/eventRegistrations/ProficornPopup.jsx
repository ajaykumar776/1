import React, { useEffect, useState } from "react";
import proficornImg from "../../assets/icons/ProfoconWhite.svg";
import bg_img from "../../assets/icons/bg_profcon.svg";
import { useNavigate } from "react-router-dom";
import { viewedRSVP } from "services/offlineEventApi";
import {
  crossIcon,
  networkingIcon,
  registrationIcon,
  tickIcon,
} from "assets/IconComponents/EventIcons";

export const ProficornPopup = ({ closeModal, rsvpId = "" }) => {
  const rsvpViewed = async (payload) => {
    try {
      const response = await viewedRSVP(payload);
      console.log(response);
      // Optionally: close modal or show success message here
      // closeModal();
    } catch (error) {
      console.error("RSVP error:", error);
    }
  };

  const handleClick = (status) => {
    const payload = {
      eventId: rsvpId,
      status,
    };
    rsvpViewed(payload);
    closeModal();
  };

  return (
    <div
      style={{ backgroundImage: `url(${bg_img})` }}
      className="w-[100%] h-[100%] bg-cover bg-center"
    >
      <div className="flex flex-col md:flex-row items-center gap-x-10 px-10 py-14">
        <img
          src={proficornImg}
          alt="Proficorn"
          className="w-[200px] h-[200px] object-contain"
        />
        <div className="flex flex-col items-start gap-y-4">
          <h2 className="text-[20px] md:text-[28px] font-semibold text-white">
            Proficorn 2025 ✨
          </h2>
          <p className="text-base md:text-[20px] sm:w-[90%] leading-[150%] text-[#EFEFEF]">
            It is going to be big and the countdown has begun! Let us know if
            you will be attending.
          </p>
          <div className="flex flex-col items-center justify-center gap-y-3">
            <button
              onClick={() => handleClick("Yes")}
              className="bg-[#141414] w-[320px] text-[#F6F7F9] rounded-lg text-sm py-3 flex justify-center items-center gap-x-3"
            >
              {tickIcon}
              Yes, I am in
            </button>
            <button
              onClick={() => handleClick("No")}
              className="text-[#141414] w-[320px] bg-[#F6F7F9] rounded-lg text-sm py-3 flex justify-center items-center gap-x-3"
            >
              {crossIcon}
              No, not this time
            </button>
            <button
              onClick={() => handleClick("Maybe")}
              className="text-[#F6F7F9] bg-transparent  rounded-lg w-[320px] text-sm py-3 flex justify-center items-center gap-x-3 "
            >
              Maybe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

//    Modal

export const ProforconPopupExciting = ({ closeModal }) => {
  const navigate = useNavigate();

  const [commingSoon, setCommingSoon] = useState(false);

  return (
    <>
      <div
        style={{ backgroundImage: `url(${bg_img})` }}
        className={`"w-[100%] h-[100%] bg-cover bg-center" ${
          commingSoon ? "hidden" : ""
        }`}
      >
        <div className=" flex flex-col md:flex-row items-center gap-x-10 px-10  py-14">
          <img
            src={proficornImg}
            alt="Proficorn"
            className="w-[200px] h-[200px] object-contain"
          />
          <div className="flex flex-col items-start gap-y-4">
            <h2 className="text-[20px] md:text-[28px] font-semibold text-white">
              Proficorn 2025 ✨
            </h2>
            <p className=" text-base md:text-[20px] sm:w-[90%] leading-[150%] text-[#EFEFEF]">
              Exciting updates await you at Proficorn 2025. Let’s get started!
            </p>
            <div className="flex flex-col items-center justify-center gap-y-3">
              <button
                onClick={() => {
                  navigate("/profile#event-registrations");
                  closeModal();
                }}
                className="bg-[#141414] w-[320px]  text-[#F6F7F9] rounded-lg text-sm py-3 flex justify-center items-center gap-x-3"
              >
                {registrationIcon}
                Event Registrations
              </button>

              <button
                onClick={() => {
                  // navigate("/proficorn");
                  setCommingSoon(true);
                  // closeModal();
                }}
                className="bg-[#141414] w-[320px]  text-[#F6F7F9] rounded-lg text-sm py-3 flex justify-center items-center gap-x-3"
              >
                {networkingIcon}
                Start Networking
              </button>
            </div>
          </div>
        </div>
      </div>
      {commingSoon && (
        <ProforconCommingSoon
          setCommingSoon={setCommingSoon}
          closeModal={closeModal}
        />
      )}
    </>
  );
};

export const ProforconCommingSoon = ({ setCommingSoon, closeModal }) => {
  const navigate = useNavigate();
  return (
    <div
      style={{ backgroundImage: `url(${bg_img})` }}
      className="w-[100%] h-[100%] bg-cover bg-center"
    >
      <div className=" flex flex-col md:flex-row items-center gap-x-10 px-10  py-14">
        <img
          src={proficornImg}
          alt="Proficorn"
          className="w-[200px] h-[200px] object-contain"
        />
        <div className="flex flex-col items-start gap-y-4">
          <h2 className="text-[20px] md:text-[28px] font-semibold text-white">
            Networking: Coming Soon ✨
          </h2>
          <p className=" text-base md:text-[20px] sm:w-[90%] leading-[150%] text-[#EFEFEF] py-2">
            Proficorn 2025 is the space where MSMEs like you meet opportunity.
            Coming soon.
          </p>
          <div className="flex flex-col items-center justify-center gap-y-3">
            <button
              onClick={() => {
                navigate("/home");
                setCommingSoon(false);
                closeModal();
              }}
              className="bg-[#141414] w-[320px]  text-[#F6F7F9] rounded-lg text-sm py-3 flex justify-center items-center gap-x-3"
            >
              Okay, got it!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
