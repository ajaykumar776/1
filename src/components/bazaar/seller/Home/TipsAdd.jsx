import React from "react";
import Explorebg from "assets/images/bazaar/bestBgImg.png";

import visual from "assets/icons/visualIcon.svg";
import engaing from "assets/icons/enagaingIcon.svg";
import selling from "assets/icons/sellingIcon.svg";
import coverImg from "assets/icons/coverIcon.svg";

 const TipsAdd = () => {
    const featureData = [
        {
          icon: visual,
          title: "Visual Appeal Matters",
          description: "Visuals can significantly impact a buyer's decision to engage with your service.",
        },
        {
          icon: engaing,
          title: "Have a Crisp and Engaging Title",
          description: "A crisp title can attract potential buyers and make them curious about your service.",
        },
        {
          icon: selling,
          title: "Highlight Unique Selling Points",
          description: "Highlight the features and benefits that set your service apart from competitors.",
        },
        {
          icon: coverImg,
          title: "Cover All Details",
          description: "A comprehensive description helps a buyer understand what you offer and how it benefits them.",
        },
      ];
  return (
    <div className="relative pb-10  ">
      <div className="absolute top-0 left-0 h-[100px] md:h-[150px] w-full">
        <img
          src={Explorebg}
          alt="Explorebg"
          className="w-full h-full object-left-top"
        />
      </div>
      <div className="relative pt-2 md:pt-5">
        <div className="max-w-[624px] space-y-3 mx-auto">
          <div className="py-5">
            <h1 className=" hidden md:block text-[18px] md:text-xl xl:text-2xl font-semibold">
            Tips to add a service to grow your business            
            </h1>
            <div className="hidden md:block text-[14px] xl:text-base mt-4 font-normal">
            Grow your business by adding the right services with these simple, effective tips.
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 max-w-[1000px] mx-5 md:mx-auto grid md:grid-cols-2 gap-6 ">
        {featureData.map((item , index) => (
        <div key={index} className="flex justify-start flex-col md:flex-row items-start md:items-center gap-x-4">
          <img
            src={item.icon}
            alt={item.title}
            className="object-contain shrink-0 w-[40px] md:w-[56px] h-[40px] md:h-[56px]"
          />
          <div className="text-left">
            <h1 className="text-[14px] md:text-base font-medium leading-[100%]">
              {item.title}
            </h1>
            <p className=" text-[12px] md:text-[14px] font-normal leading-[140%] text-[#A3A3A3] mt-2">
              {item.description}
            </p>
          </div>
        </div>
      ))}
        </div>
      </div>
    </div>
  );
};
export default TipsAdd;