import React from "react";
import DownArrow from "assets/IconComponents/DownArrow";
import { Link } from "react-router-dom";



const hero = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/icons/event/Hero.svg";
const rajivImg = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/icons/event/bgMba.svg";


const MbaBanner = ({ activeEvent }) => {
  let paymentShow = activeEvent?.enablePayment || false;
  return (
    <div
      className="relative  bg-no-repeat bg-center bg-cover  rounded-xl m-2 md:m-5 "
      style={{ backgroundImage: `url(${hero})` }}
    >
      <Link
        to={-1}
        className="bg-[#FFFFFF1A] px-2 py-1 rounded-full absolute top-2 left-2 hidden md:inline-flex items-center"
      >
        <DownArrow className="text-white  rotate-90" size="w-5 h-5" />
        <span className="text-white ml-1 font-medium leading-[100%]">Back</span>
      </Link>

      <div className="flex  flex-col-reverse md:flex-row  gap-5 md:gap-10">
        <div className="flex justify-center items-end w-full md:w-[50%]">
          <img src={rajivImg} alt="rajivImg" />
        </div>
        <div className="flex justify-start items-start">
          <div className="text-white p-5 xl:p-10 mx-auto ">
            <h2 className="text-[22px] lg:text-[24px] font-bold  uppercase leading-[100%] pb-3">
              Growth in Your Business
            </h2>
            <div className="bg-[#292289] border border-[#FFFFFF1A] rounded-[10px] text-left p-4 mt-2 space-y-2 md:space-y-4">
              <h2 className=" text-base md:text-[20px] font-normal  border-b border-[#FFFFFF40] pb-5">
                Total Amount: <span className="font-semibold"> {
                  !paymentShow ? activeEvent?.price?.full : activeEvent?.price?.actual
                }</span>/- 
                + GST
              </h2>
              {paymentShow && (
              <>
                <h2 className="text-[18px]">
                  Deposit:{" "}
                  <span className="text-[#FFD84D] font-bold">{activeEvent?.price?.deposit}/-</span>
                </h2>
                <h3 className="text-[12px] opacity-50 mb-2">Pay Deposit :</h3>

                <div>
                  <a
                    href={activeEvent?.payment_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-t from-[#EF9A19] min-w-[200px] flex justify-center items-center px-16 py-3 mt-2  to-[#FFC938] h-[45px] md:h-[60px] p-2 rounded-lg  text-[#292289] font-bold  border-[1.5px] border-[#FFFFFF66]"
                  >
                    <span className="text-[25px] text-[#292289] font-bold leading-[135%] ">
                      Pay {activeEvent?.price?.deposit}/-
                    </span>
                  </a>
                </div>
              </>
               )} 
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MbaBanner;
