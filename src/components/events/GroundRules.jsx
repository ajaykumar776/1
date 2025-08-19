import React from "react";
import internet from "../../assets/icons/event/Internet.svg";
import camera from "../../assets/icons/event/camera.svg";
import display from "../../assets/icons/event/displayName.svg";
import suitable from "../../assets/icons/event/suitable.svg";
import dreesCode from "../../assets/icons/event/dreesCode.svg";
import stationery from "../../assets/icons/event/statonery.svg";
import tickMark from "../../assets/icons/tickmarkIcon.png";

const GroundRules = () => {
  const trainingItems = [
    {
      id: 1,
      icon: internet,
      title: "Internet",
      description:
        "You need to have a stable Internet Connection. Your Internet Connection is your Responsibility as this is ONLINE and will be a LIVE TRAINING.",
    },
    {
      id: 2,
      icon: camera,
      title: "Camera",
      description:
        "Your Laptop/Desktop Camera needs to be ON throughout the training. At any point of the session, your camera cannot be OFF",
    },
    {
      id: 3,
      icon: display,
      title: "Display Name",
      description:
        "Ensure you use Your Registered NAME while registering in Zoom. Do not give short names or initials or your business name.",
    },
    {
      id: 4,
      icon: suitable,
      title: "Suitable Device",
      description:
        "Avoid using iPad for Zoom meetings of our training programs; opt for a computer or laptop for better stability and functionality.",
    },

    {
      id: 5,
      icon: dreesCode,
      title: "Dress Code",
      description:
        "While you are attending this program from the comfort of your home or office, we urge you to be in formals or smart casuals. We want you to dress up like you are coming for the event physically.",
    },
    {
      id: 6,
      icon: stationery,
      title: "Stationery",
      description:
        "Make sure you have a fresh notebook, a Pen, and a workbook printout.",
    },
  ];

  return (
    <div className="m-2 md:m-5 ">
      <div className="my-10 max-w-[580px] mx-auto text-left md:text-center">
        <h2 className="text-[20px] md:text-[30px]  font-bold leading-[150%] tracking-[-0.9px]">
          <span className="text-[#5278FF] mr-2">Ground Rules</span>
          For The Program
        </h2>
        <p className="text-[#666] text-[16px] md:text-[20px]  font-normal leading-[150%] ">
          Kindly adhere to these ground rules so that we have a unique and
          seamless learning experience.
        </p>
      </div>

      <div className="rounded-[20px] md:rounded-[30px] bg-[#F4F6FB] sh
adow p-4 md:p-8">
        <div className="grid md:grid-cols-2 gap-x-14 gap-y-5">
          {trainingItems.map((item) => (
            <div key={item.id} className="flex items-start gap-x-6">
              <img
                src={item.icon}
                alt={item.title}
                className="object-contain w-10 h-10 md:w-12 md:h-12"
              />
              <div className="text-left">
                <h2 className="text-[18px] md:text-[20px] leading-[150%] font-semibold">
                  {item.title}
                </h2>
                <p className=" text-[14px] md:text-base leading-[28px] text-[#666] tracking-normal font-medium w-[95%]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3">
          <div className="flex justify-center  items-center gap-x-4 my-5 text-sm text-left md:text-center md:text-base font-medium leading-[20px] text-[#666]">
            <img src={tickMark} alt="tickMark" className="w-6 h-6" />
            Please note that if the camera is not ON or the Display name is
            different, our back-end team will put you in the waiting room.
          </div>
          <div className="text-[#5EC064] text-base md:text-[18px] font-semibold leading-[130%] tracking-normal">
            “ STAY FOCUSED AND STAY ON TIME. BE THERE, AND BE PREPARED “
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroundRules;
