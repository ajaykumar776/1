import React from "react";
import ArrowIcon from "assets/IconComponents/ArrowIcon";
import { useNavigate } from "react-router-dom";

const growthsetimg = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/growthAddImg.svg";

const GrowthAd = () => {
  const navigate = useNavigate();
  return (
    <div className=" bg-[#8EDBFB]  rounded-[16px] relative text-left h-[214px] overflow-hidden">
      <div className="grid grid-cols-2 px-4 py-2">
        <div className=" text-[#141414] mt-3 ">
          <div className=" font-bold  text-[14px] leading-[12px] ">GROWTH</div>
          <div className="text-[16px] leading-[20px] font-medium mt-2 pr-3">
            Explore the library of 10+ resources now!
          </div>
        </div>

        <div className="h-[137px]">
          <img
            src={growthsetimg}
            alt="growthsetimg"
            className="object-cover "
           
            loading="lazy"
          />
        </div>
      </div>
      <div className="bg-[#FFFFFF73] px-2 py-3 grid grid-cols-2 gap-4">
        <div
          className="inline-flex group rounded-full cursor-pointer border border-[#141414] py-2 w-[164px] justify-center items-center gap-2 transition-transform transform  hover:bg-black"
          onClick={() => navigate("/growth")}
        >
          {/* Default state (black) */}
          <div className="flex items-center gap-2 group-hover:hidden text-[#141414]">
            Check it out <ArrowIcon width="20" height="12" color="#141414" />
          </div>
          {/* Hover state (white) */}
          <div className=" items-center gap-2 hidden group-hover:flex text-white">
            Check it out <ArrowIcon width="20" height="12" color="#fff" />
          </div>
        </div>

        {/* <div className="flex items-center justify-center gap-2 ">
          <div className="flex -space-x-2">
            <div className="w-[32px] h-[32px] bg-white rounded-full text-black flex justify-center items-center text-[12px] font-medium border border-gray-300">
              AG
            </div>

            <div className="w-[32px] h-[32px] bg-[#000] text-white rounded-full flex justify-center items-center text-[12px] font-medium border border-gray-300">
              BG
            </div>

            <div className="w-[32px] h-[32px] bg-white rounded-full text-black flex justify-center items-center text-[12px] font-medium border border-gray-300">
              CG
            </div>
          </div>

          <div className="text-[#141414] text-[14px] leading-[18px] font-medium">
            Join 50+ members
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default GrowthAd;
