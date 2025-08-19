import React from "react";
import { useNavigate } from "react-router-dom";

const bgpaceSession =
  "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/bgpaceSession.svg";
const business =
  "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/business.svg";

const PaceSession = () => {
  const navigate = useNavigate();
  return (
    <div
      className="bg-right bg-cover bg-no-repeat p-4 rounded-[16px] relative text-left h-[184px]"
      style={{ backgroundImage: `url(${bgpaceSession})` }}
    >
      <div className="flex justify-center items-start">
        <div className=" text-[20px] leading-[30px] mt-3 ">
          <div className="text-white font-normal">
            {" "}
            Ready for your upcoming{" "}
          </div>
          <div className="text-[#FFD84D] font-bold">PACE SESSION ?</div>
        </div>

        <div>
          <img src={business} alt="business" className="object-contain " />
        </div>
      </div>

      <div className="absolute bottom-5 left-5">
        <div
          className="inline-flex justify-center items-center transition-transform  transform w-[162px] h-[40px] bg-[#141414] hover:bg-white text-white hover:text-black text-sm md:text-base rounded-full"
          onClick={() => {
            navigate("/event");
          }}
        >
          Start your session
        </div>
      </div>
    </div>
  );
};

export default PaceSession;
