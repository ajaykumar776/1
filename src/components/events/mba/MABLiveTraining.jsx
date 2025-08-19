import React from "react";
import mma_img from '../../../assets/icons/event/MMA.png'
import mmp_img from '../../../assets/icons/event/MMP.png'
import pmp_img from '../../../assets/icons/event/PMP.png'
import sap_img from '../../../assets/icons/event/SAP.png'
import tpp_img from '../../../assets/icons/event/TPP.png'
import oli_img from '../../../assets/icons/event/OLI.png'





const MABLiveTraining = () => {
  const programs = [
    {
      id: 1,
      title: "Model & Marketing Accelerator (MMA)",
      date: "31st July, 1st & 2nd August 2025 (3 Days)",
      image: mma_img,
    },
    {
      id: 2,
      title: "Sales Accelerator Program - SAP ",
      date: "11th, 12th & 13th September 2025 (3 Days)",
      image: sap_img,
    },
    {
      id: 3,
      title: "Operations Leadership Intensive - OLI",
      date: "17th, 18th, 19th & 20th Dec 2025 (4 Days)",
      image: oli_img,
    },
    {
      id: 4,
      title: "Magnetic Marketing Program - MMP",
      date: "12th, 13th & 14th February 2026 (3 Days)",
      image: mmp_img,
    },
    {
      id: 5,
      title: "Team PACE Program - TPP",
      date: "16th & 17th April 2026 (2 Days)",
      image: tpp_img,
    },
    {
      id: 6,
      title: "Performance Management Program - PMP",
      date: "13th & 14th June 2026 (2 Days)",
      image: pmp_img,
    },
  ];

   

  return (
    <div className="m-2 md:m-5 bg-white">
      <div className="flex justify-start">
        <div className="text-left  text-[18px] md:text-2xl font-bold relative inline mb-5 ">
          <span className="bg-[#dbdafa] p-2 w-[100%] absolute bottom-0"> </span>
          <span className="relative z-10">Live Training</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {programs.map((program) => (
          <div key={program.id} className="text-left space-y-2">
            <div className="h-[240px] bg-gray-200 rounded-lg overflow-hidden">
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <h2 className="text-base md:text-[18px] font-bold leading-[100%]">
              {program.title}
            </h2>

            <p className="text-[#3D3D3D] text-sm md:text-base font-medium">
              {program.date}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MABLiveTraining;
