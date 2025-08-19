import React from "react";
import Explorebg from "assets/images/bazaar/Explorebg.png";
import seller from "assets/images/bazaar/seller.png";
import network from "assets/images/bazaar/network.svg";
import support from "assets/images/bazaar/support.svg";
import rupee from "assets/images/bazaar/rupee.svg";
import { useNavigate } from 'react-router-dom';



const BecomeSeller = () => {
  const navigate = useNavigate();
  const networkItems = [
    {
      image: network,
      text: "Grow your business network",
    },
    {
      image: support,
      text: "Support MSMEs",
    },
    {
      image: rupee,
      text: "Increase your revenue",
    },
  ];

  return (
    <div className="relative pb-10 ">
      <div className="absolute top-0 left-0 h-[100px] md:h-[150px] w-full">
        <img
          src={Explorebg}
          alt="Explorebg"
          className="w-full h-full object-left-top"
        />
      </div>
      <div className="relative pt-2 md:pt-5">
        {/* <div className="max-w-[624px] space-y-3 mx-auto">
          <div className="py-5">
            <h1 className=" hidden md:inline text-[18px] md:text-xl xl:text-2xl font-semibold">
              Become a Seller on QL One Bazaar
            </h1>

            <p className="hidden md:inline text-[14px] xl:text-base mt-4 font-normal">
              Take the next step in your business journey by becoming a seller on Bazaar
            </p>
          </div>
          
        </div> */}
        <div className="pb-4">
            <h1 className="text-[18px] md:text-xl xl:text-2xl font-semibold">
            Become a Seller on QL One Bazaar
            </h1>
            <p className="hidden md:inline text-base mt-2 font-normal">
            Take the next step in your business journey by becoming a seller on Bazaar            </p>
          </div>
        <div className=" bg-[#FFFEFD]  grid md:grid-cols-2 rounded-xl w-[90%] mx-auto border border-[#EBEBEB]">
          <div>
            <img
              src={seller}
              alt="Seller"
              className="w-full h-full object-cover  "
            />
          </div>

          <div className=" md:hidden inline text-left px-1 pb-2 border-b mx-2">
            <h1 className="  text-[18px]  font-semibold">
              Become a Seller on QL One Bazaar
            </h1>
            <p className="md:hidden inline text-[12px]  mt-4 font-normal">
              Lorem ipsum dolor sit amet consectetur. Sed lorem porttitor sit amet
            </p>
          </div>


          <div className="p-3 text-left space-y-3 flex flex-col justify-between items-start md:pl-10">
            <h1 className=" text-[14px] md:text-base font-semibold leading-[100%]">
              Benefits of being a Seller on QL One Bazaar
            </h1>

            <div>
              {networkItems.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-start items-center gap-x-3 my-3"
                >
                  <img
                    src={item.image}
                    alt={item.text}
                    className="object-contain bg-[#FFEBD7] p-1 rounded-full"
                  />
                  <span className="text-[14px] text-[#3D3D3D] font-normal leading-[140%]">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <button 
              className="bg-[#141414] text-white text-base rounded-lg w-[256px] py-2"
              onClick={() => navigate('/seller/addservice')}
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BecomeSeller;
