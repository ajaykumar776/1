import React from "react";
import editPng from "assets/icons/bazaarEditIcon.svg"
import ArrowIcon from "assets/IconComponents/ArrowIcon";
import personIcon from 'assets/icons/personIcon.png'

const BazaarAddCard = () => {
  return (
    <div
      className="rounded-2xl p-5 space-y-4"
      style={{
        background:
          "linear-gradient(236.63deg, #272ED1 12.91%, #276BD1 56.75%, #5C88F8 92.99%)",
      }}
    >
      <div className="flex justify-between items-center">
        <span className="uppercase text-[12px] text-white  font-medium tracking-widest">
          BAzaar
        </span>
        <span
          style={{
            background:
              "linear-gradient(92.66deg, #DFBD64 14.38%, #F3E997 82.17%, #F5EE9D 89.85%)",
          }}
          className="text-[#292929] font-medium text-[12px] py-1 px-3 rounded-full"
        >
          MBA EXCLUSIVE
        </span>
      </div>

      <div className="flex space-x-2">

        <img src={editPng} alt="editPng" />

        <span className="text-white font-semibold text-[18px] leading-[32px] tracking-wide font-inter">Wanna become a seller? Update your bio!</span>
      </div>
      <div className="text-[#E0E0E0] text-sm my-2 text-left">
        Add your services, and start selling today. Let's make your experience exceptional!
      </div>
       <div className="flex justify-between items-center">
       
         <img src={personIcon} alt="personIcon" />
        <span
      
      
          className="text-[#FFFFFF] font-medium text-[12px] py-1 px-3 rounded-full border  inline-flex
          items-center gap-2 transition-transform transform  hover:bg-black"
        >
         Update now  <ArrowIcon width="20" height="12" color="#fff" />
        </span>
      </div>
    </div>
  );
};

export default BazaarAddCard;
