import React from "react";
import { useNavigate } from "react-router-dom";
import TPPBlack from "assets/images/TPP-Black.png";
import pmp_bg from "assets/icons/PMP_bg.svg";
import pmp_logo from "assets/images/PMP_logo.svg"

const TppProgramCard = () => {
  const navigate = useNavigate();
  return (
    <div
      className="h-[184px] border flex justify-center items-center rounded-[16px] gap-x-4 "
      style={{
        background: "linear-gradient(260.14deg, #FF6B5E 8.79%, #FFD6B3 85.19%)",
      }}
    >
      <div className=" flex justify-start items-start flex-col gap-y-4 ">
        <div className="text-left text-[20px] ">
          <h2 className="font-medium">Empower team with</h2>
          <h2 className=" font-semibold">clarity and culture</h2>
        </div>
        <button
          className="inline-block transition-transform transform w-[162px] h-[40px] bg-[#141414] hover:bg-white text-white hover:text-black text-sm md:text-base rounded-full"
          onClick={() => {
            navigate("/tpp-event");
          }}
        >
          Start your session
        </button>
      </div>

      <div className="shrink-0">
        <img src={TPPBlack} alt="bmaimg" className=" scale-90 object-contain" />
      </div>
    </div>
  );
};

export default TppProgramCard;

export const PMPProgramCard = () => {
  const navigate = useNavigate();
  return (
    <div
      className="h-[184px] border flex justify-center items-center rounded-[16px] gap-x-4 "
        style={{
          backgroundImage: `url(${pmp_bg})`,
          backgroundSize: "cover"
        }}
    >
      <div className=" flex justify-start items-start flex-col gap-y-4 ">
        <div className="text-left text-[20px] ">
          <h2 className="font-medium">Boost Team Output</h2>
          <h2 className=" font-semibold">Consistently</h2>
        </div>
        <button
          className="inline-block transition-transform transform w-[162px] h-[40px] bg-[#141414] hover:bg-white text-white hover:text-black text-sm md:text-base rounded-full"
          onClick={() => {
            navigate("/pmp-event");
          }}
        >
          Start your session
        </button>
      </div>

      <div className="shrink-0">
        <img src={pmp_logo} alt="bmaimg" className=" scale-90 object-contain" />
      </div>
    </div>
  );
};




