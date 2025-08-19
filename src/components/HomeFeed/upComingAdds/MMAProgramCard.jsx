import React from "react";
import { useNavigate } from "react-router-dom";
import TPPBlack from "assets/images/TPP-Black.png";
import MmaWhite from "assets/images/MMALogo.svg";


const MMAProgramCard = () => {
  const navigate = useNavigate();
  return (
    <div
      className="h-[184px] border flex justify-center items-center rounded-[16px] gap-x-4 "
      style={{
        background: "linear-gradient(257deg, rgba(255, 158, 80, 0.9) 11.67%, #FFC977 47.92%, #FFE3A1 81.24%)"
      }}
    >
      <div className=" flex justify-start items-start flex-col gap-y-4 ">
        <div className="text-left text-[20px] ">
          <h2 className="font-medium">Master <span className=" font-semibold">  Strategy</span>, </h2>
          <h2 className=" font-semibold"> Marketing & Profitability</h2>
        </div>
        <button
          className="inline-block transition-transform transform w-[162px] h-[40px] bg-[#141414] hover:bg-white text-white hover:text-black text-sm md:text-base rounded-full"
          onClick={() => {
            navigate("/mma-event");
          }}
        >
          Start your session
        </button>
      </div>

      <div className="shrink-0">
        <img src={MmaWhite} alt="mmaimg" className="  w-[176px] h-[57px] object-contain" />
      </div>
    </div>
  );
};

export default MMAProgramCard;
