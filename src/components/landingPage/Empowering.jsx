import React, { useEffect, useState } from "react";

import Button from "../shared/Button";
import { useDispatch, useSelector } from "react-redux";

import { setInput } from "@feature/slice/appSlice";
import LoginComponent from "./LoginComponent";

const empowering =
  "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/landing/empowering.svg";
const shadowEffect =
  "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/shadowEffect.png";

const Empowering = () => {
  const { loginPage, token } = useSelector((state) => state.app);

  const dispatch = useDispatch();

  useEffect(() => {
    if (token) {
      window.location.href = "/home";
    }
  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  //   text animation
  const fixedText = "Enter your registered ";
  const dynamicParts = ["Phone number", "Email address"];

  const [dynamicPartIndex, setDynamicPartIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDynamicPartIndex((prevIndex) => (prevIndex + 1) % dynamicParts.length);
    }, 2000); // Change dynamic part every 3 seconds

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="flex flex-col-reverse md:flex-row justify-center items-center h-full sm:h-screen overflow-hidden text-[#1C1B1D]">
      <div className="relative flex flex-col items-center md:items-start text-center md:text-left mb-8 md:mb-0 md:w-1/2 lg:px-4">
        <div className="relative z-10 font-bold space-y-5 xl:space-y-10  ">
          <h1 className="text-[32px] font-inter  lg:text-[50px] xl:text-[64px] leading-[50px] lg:leading-[60px] xl:leading-[100px]  text-[#1C1B1D] mb-4">
            Empowering business owners
          </h1>
          <h2 className="text-[#000A25] text-[24px] leading-[29px]  mb-6">
            Explore business growth like never before!
          </h2>
          <div className="flex flex-col md:flex-row items-start gap-2 lg:gap-4 w-full xl:w-[90%] sm:-ml-4 p-4 rounded-lg">
            <input
              type="text"
              value={loginPage.input}
              //   placeholder="Enter your registered phone number or email address"
              placeholder={`${fixedText}${dynamicParts[dynamicPartIndex]}`}
              className="py-3 px-5 rounded-lg w-full sm:w-[80%] h-[55px] outline-none  text-sm font-medium
              ring-1 ring-[#A9AAB3] focus:ring-1 focus:ring-[#FFC938] 
              focus:shadow-sm focus:shadow-[#FFC938] transition duration-300"
              onChange={(e) => dispatch(setInput(e.target.value))}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  openModal();
                }
              }}
            />

            <Button
              label="Log In"
              customClass="w-full sm:w-[120px] mt-4 sm:mt-0 h-[50px]"
              onClick={() => openModal()}
            />
          </div>
        </div>

        <img
          src={shadowEffect}
          alt="shadowEffect"
          className="absolute top-[10%] left-[20%] "
        />
      </div>
      <div className="md:w-1/2 pt-16 md:pt-0">
        <img
          src={empowering}
          alt="Empowering Business"
          className="w-full h-auto object-cover max-w-full"
        />
      </div>

      {isModalOpen && (
        <LoginComponent isOpen={isModalOpen} closeCall={closeModal} />
      )}
    </div>
  );
};

export default Empowering;
