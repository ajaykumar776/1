import React from "react";
import { useNavigate } from "react-router-dom";



const bg_img = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/HomeFeed/bg_BMA.svg";
const bmaimg = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/HomeFeed/bma_img.svg";

const BMAProgramCard = () => {
  const navigate = useNavigate();
  return (
    <div
      className="h-[184px] border flex justify-center items-center rounded-xl p-2 gap-x-3"
      style={{ backgroundImage: `url(${bg_img})`, backgroundSize: "cover" }}
    >
      <div className=" flex justify-start items-start flex-col gap-y-4">
        <div className="text-left text-[20px] font-semibold">
          <h2> Build a Stronger</h2>
          <h2 className="font-medium">Business Model with us</h2>
        </div>
        <div
          className="inline-flex items-center justify-center cursor-pointer transition-transform transform w-[162px] h-[40px] bg-[#141414] hover:bg-white text-white hover:text-black text-sm md:text-base rounded-full"

          onClick={() => {
            navigate("/bma-event");
          }}
        >
          Start your session
        </div>
      </div>

      <div className="shrink-0">
        <img src={bmaimg} alt="bmaimg" />
      </div>
    </div>
  );
};

export default BMAProgramCard;
