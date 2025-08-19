import React from "react";
import { useNavigate } from "react-router-dom";

const ExploreNow = ({ image, description, link }) => {
  const navigate = useNavigate();

  return (
    <div className=" rounded-xl md:rounded-[24px] bg-[linear-gradient(192deg,#F8FFF9_2.48%,#ECFAEE_104.55%)] p-6 md:h-[184px] md:m-5 shadow-sm">
      <div className="flex justify-between flex-col md:flex-row items-center gap-7 lg:gap-x-20">
        {/* Image Section */}
        {image && (
          <div className="flex-shrink-0">
            <img src={image} alt="explore-img" className="object-contain" />
          </div>
        )}

        {/* Text Section */}
        <div className="flex-grow md:text-left">
          <h2 className="text-[#7A7A7A] text-base md:text-[20px] leading-[135%]">
            Time is running out
          </h2>
          {description && (
            <p className="w-full xl:w-[80%] text-[20px] lg:text-[28px] leading-[135%] font-bold">
              {description}
            </p>
          )}
        </div>

        {/* Button Section */}
        {link && (
          <div className="flex-shrink-0">
            <div
              onClick={() => navigate(link)}
              className="bg-[#141414] h-[54px] w-[212px] text-sm md:text-base text-[#F5F5F5] font-medium px-10 py-2 rounded-full hover:bg-white hover:text-black transition-colors duration-300 border border-[#141414] flex justify-center items-center cursor-pointer"
            >
              Explore Now
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExploreNow;
