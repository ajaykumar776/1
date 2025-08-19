import React from 'react'
import { useNavigate } from 'react-router-dom';

const ResourcesCard = ({ title, imageUrl ,card }) => {
    const navigate = useNavigate();
    return (
      <div
        className="relative h-[211px] md:h-[280px] xl:h-[344px] text-left rounded-[8px] bg-center bg-cover bg-no-repeat overflow-hidden cursor-pointer group"
        style={{
          backgroundImage: `url('${imageUrl}')`,
        }}
        onClick={() => navigate("/growth/resourceview", { state:card })}
      >
        {/* Gradient Background Animation */}
        <div className="absolute inset-0 bg-gradient-to-t from-black group-hover:from-[30%] to-transparent bg-opacity-60 transition-all duration-500 ease-in-out"></div>
  
        {/* Text Section */}
        <div className="absolute bottom-0 left-0 right-0 p-3 transition-all duration-500 ease-in-out group-hover:bottom-8">
          <h1 className="text-white text-[14px] lg:text-[18px] leading-[135%] line-clamp-2 font-bold mb-2">
            {title}
          </h1>
          <h2 className="text-[#1AB584] text-[12px] lg:text-[16px]  font-medium">Read More</h2>
        </div>
      </div>
    );
  };

  export default ResourcesCard ;