import React from "react";

import DownArrow from "assets/IconComponents/DownArrow";
import { Link } from "react-router-dom";


const hero = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/icons/event/Hero.svg";
const rajivImg = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/icons/event/rajivImg.svg";

const GrowthBanner = () => {
  return (
    <div
      className="relative  bg-no-repeat bg-center bg-cover  rounded-xl m-2 md:m-5"
      style={{ backgroundImage: `url(${hero})` }}
    >
      <Link
        to={-1}
        className="bg-[#FFFFFF1A] px-2 py-1 rounded-full absolute top-2 left-2 hidden md:inline-flex items-center"
      >
        <DownArrow className="text-white  rotate-90" size="w-5 h-5" />
        <span className="text-white ml-1 font-medium leading-[100%]">Back</span>
      </Link>

      <div className="flex  flex-col-reverse md:flex-row justify-between items-end   ">
        <div>
          <img src={rajivImg} alt="rajivImg" />
        </div>
        <div className="text-white p-5 xl:p-10 mx-auto ">
          <h2 className="text-[22px] lg:text-[24px] font-bold  uppercase leading-[100%] pb-3">
            Growth in Your Business
          </h2>
          <div className="bg-[#292289] border border-[#FFFFFF1A] rounded-[10px] text-left p-4 mt-2 space-y-2 md:space-y-4">
            <h2 className=" text-base md:text-[20px] font-normal  border-b border-[#FFFFFF40] pb-5">
              Total Amount: <span className="font-semibold"> ₹ 99,999/</span>- +
              GST
            </h2>
            <h2 className="text-[18px]">
              Deposit:{" "}
              <span className="text-[#FFD84D] font-bold">₹ 14,750/-</span>
            </h2>
            <h3 className="text-[12px] opacity-50">Pay Deposit :</h3>

            <button className="text-center bg-[#EF9A19]  p-2 rounded-lg w-full text-[#292289] font-bold ">
              Pay ₹ 14,750/-
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrowthBanner;
