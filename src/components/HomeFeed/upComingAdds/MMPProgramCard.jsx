import React from "react";
import { useNavigate } from "react-router-dom";
import mmplogo from "assets/images/HomeFeed/mmpLogo.svg";
import mmp_logo from "assets/icons/mmp_logo.svg";


  

const MMPProgramCard = () => {
  const navigate = useNavigate();
  return (
    <div
      className="h-[184px] border flex justify-between items-center rounded-xl py-2 px-6 gap-x-3"
      style={{
        background:
          "linear-gradient(236.63deg, #F2C94C 12.91%, #F2994A 92.99%)",
      }}
    >
      <div className=" flex justify-between items-start flex-col gap-y-4 ">
        <div className="text-left text-[20px] font-semibold space-y-2">
          <h2> Empower team with </h2>
          <h2 className="font-medium">clarity and culture</h2>
        </div>
        <div
          className="inline-flex items-center justify-center cursor-pointer transition-transform transform w-[162px] h-[40px] bg-[#141414] hover:bg-white text-white hover:text-black text-sm md:text-base rounded-full"
          onClick={() => {
            navigate("/mmp-event");
          }}
        >
          Start your session
        </div>
      </div>

      <div className="shrink-0">
        <img src={mmp_logo} alt="mmplogo" className="w-full h-full" />
 
 
      </div>
    </div>
  );
};

export default MMPProgramCard;



  
