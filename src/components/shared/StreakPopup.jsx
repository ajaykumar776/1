import React from "react";
import streakImg from "assets/images/streakImg.png";
import { useNavigate } from "react-router-dom";
import welcomeBackImg from "assets/images/welcomeBackImg.png";

 export const StreakPopup = ({count,closeModal}) => {
  console.log(count,"count")
  const navigate = useNavigate();
  return (
    <div className="px-6 py-5 md:py-10 flex justify-center flex-col items-center space-y-6">
      <img src={streakImg} alt="streakImg" className="w-full h-auto" />
      <h2 className="text-[#171A21] text-sm md:text-base font-bold">
        {count} connections! You’re on a streak!
      </h2>
      <p className="text-[#525252] text-[12px] md:text-sm leading-[135%] text-center">
        This is how it starts, continue building your business circle
      </p>

      <button
       onClick={() => { closeModal() ; navigate("/proficorn")}}
        className="text-[#FFFFFF] bg-[#141414] rounded-md text-bold text-sm h-[40px] md:h-[48px] w-full"
      >
        Keep connecting
      </button>
    </div>
  );
};


 export const WelcomeBackPopup = ({closeModal}) => {
  const navigate = useNavigate();
  return (
    <div className="px-6 py-5 md:py-10 flex justify-center flex-col items-center space-y-6">
   <img src={welcomeBackImg} alt="welcomeBackImg" className="w-[142px] h-[131px]" />
      <h2 className="text-[#171A21] text-sm md:text-base font-bold">
       Hey there, good to see you again! 👋
      </h2>
      <p className="text-[#525252] text-[12px] md:text-sm leading-[135%] text-center">
      Start building real connections with your Proficorn community
      </p>

      <button
        onClick={() => { closeModal() ; navigate("/proficorn")}}
        className="text-[#FFFFFF] bg-[#141414] rounded-md text-bold text-sm h-[40px] md:h-[48px] w-full"
      >
   Meet your community
      </button>
    </div>
  );
};


