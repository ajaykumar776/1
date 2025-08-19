import React from "react";
import { useNavigate } from "react-router-dom";

const bg_img =
  "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/bg_oli.svg";
const oliImage =
  "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/OLILogo.png";

const OLiProgramCard = () => {
  const navigate = useNavigate();
  return (
    <div
      className="h-[184px] border flex justify-center items-center rounded-[16px] gap-x-4 "
      style={{ backgroundImage: `url(${bg_img})`, backgroundSize: "cover" }}
    >
      <div className=" flex justify-start items-start flex-col gap-y-4 ">
        <div className="text-left text-[20px] ">
          <h2 className="font-semibold">Business Operations</h2>
          <h2 className=" font-medium">mastery begins here</h2>
        </div>
        <button
          className="inline-block transition-transform transform w-[162px] h-[40px] bg-[#141414] hover:bg-white text-white hover:text-black text-sm md:text-base rounded-full"
          onClick={() => {
            navigate("/oli-event");
          }}
        >
          Start your session
        </button>
      </div>

      <div className="shrink-0">
        <img src={oliImage} alt="bmaimg" className="w-[197px] h-[65px]" />
      </div>
    </div>
  );
};

export default OLiProgramCard;
