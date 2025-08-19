import React from "react";
import Funding from "../../assets/icons/funding.png";
import experiences from "../../assets/icons/experiences.png";
import magazine from "../../assets/icons/magazine.png";
import bgimg from "../../assets/images/bgimg.png";

// Benefits Data with `colSpan` and `bg_gradient` properties
const benefitsData = [
  {
    id: 1,
    title: "Funding",
    description: "Big dreams should play big! Grow your business with financial support from us. Achieve your goals with our tailored solutions.",
    image: Funding,
    status: "Coming Soon!",
    colSpan: "col-span-1",
    bg_gradient: "linear-gradient(195.52deg, #FFFCF6 4.15%, #F8F3FF 69.38%)",
  },
  {
    id: 2,
    title: "Experiences",
    description: "We want to make every MSME business owner go through memorable experiences in their lives and inspire them to do better - every single day and give back to the community that we have dedicated our existence to!",
    image: experiences,
    status: "",
    colSpan: "lg:col-span-2 col-span-1", 
    bg_gradient: "linear-gradient(195.52deg, #FFFCF6 4.15%, #FFFBEA 69.38%)"
  },
  {
    id: 3,
    title: "Business success magazine",
    description: "Get inspired by real stories of growth and transformation! Explore MSME success, empowering leadership insights, and strategies for thriving businesses. You’ll find tools, tips, and behind-the-scenes stories—join the journey and be part of the success too!",
    image: magazine,
    status: "",
    colSpan: "lg:col-span-3 col-span-1", 
    bg_gradient: "linear-gradient(195.52deg, #FFFCF6 4.15%, #FFF5FF 69.38%)", 
  },
];

const Benefit = () => {
  return (
    <div className="min-h-screen">
      {/* Title Section */}
      <div className=" lg:w-[50%] font-inter  text-[#1C1B1D] text-[24px]  md:text-[40px] leading-[33px] md:leading-[48px] font-extrabold text-left my-10">
        Even more features that benefit your business
      </div>

      {/* Grid of Benefits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-[#1C1B1D]">
        {benefitsData.map(({ id, title, description, image, status, colSpan, bg_gradient }) => (
          <div
            key={id}
            className={`p-4 md:p-8 bg-white border border-[#F3EFE8] bg-cover bg-center rounded-md ${colSpan}`}
            style={{
              backgroundImage: `url(${bgimg}), ${bg_gradient}`, 
            }}
          >
            <div className="flex justify-between items-start">
              <img src={image} alt={title} className="w-[72px] h-[72px] object-contain" />
              
              {status && <div className=" text-[14px] md:text-[16px] leading-[20px] font-medium">{status}</div>}
            </div>
            
            <div className="text-[18px] font-inter  md:text-[24px] leading-[29px] font-bold text-left my-5">{title}</div>
            <div className=" text-[14px] md:text-[16px] leading-[20px] md:leading-[28px] font-normal text-left">{description}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Benefit;
