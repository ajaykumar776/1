import React from "react";
import tickmarkIcon from "assets/icons/tickmarkIcon.png";
import timerIcon from "assets/icons/timer.png";
import tickSquare from "assets/icons/tick-square.png";
import cancelationImg from 'assets/icons/cancelIcon.png'

import cx from "classnames";

const StepperStatus = ({ steps,orderStatus }) => {

  const renderStepIcon = (step, index) => {
    switch (step.status) {
      case "completed":
        return tickmarkIcon;
      case "active":
        if (index === 1) {
          return timerIcon;
        } else {
          return tickSquare;  
        }
      case "inactive":
        return tickSquare;
        case "cancelled"  : 
        return cancelationImg;
      default:
        return null; 
    }
  };

  return (
    <div className="">
      <div className="relative flex items-center justify-between w-[90%] sm:w-[400px] md:w-[500px] mx-auto">
        {/* Connector Line */}
        <div className="absolute top-[25%] left-[12%] md:left-[10%] w-[80%] md:w-[84%] mx-auto z-0 flex">
          {steps?.map((step, index) => {
            if (index === steps.length - 1) return null;

            const isActive = steps[index + 1].status === "completed";

            return (
              <div
                key={index}
                className={`flex-1 h-1 border-t-2 ${
                  isActive ? "border-green-500" : "border-gray-300"
                } border-dashed`}
              ></div>
            );
          })}
        </div>

        {steps?.map((step, index) => (
          <div key={index} className="relative flex flex-col items-center">
            <div
              className={cx(
                "w-6 md:w-8 h-6 md:h-8 flex items-center justify-center bg-white border rounded-full text-white font-bold"
              )}
            >
              <div className={` ${step.status !== "active" ? "" : "opacity-30"}`}>
                <img
                  src={renderStepIcon(step, index)}
                  alt="step icon"
                  className="object-contain"
                />
              </div>
            </div>

            {/* Step Label */}
            <div
              className={`text-[10px] md:text-[14px] mt-2 ${
                ( step.status !== "active" || step.status !== "inactive" )  ? "" : "opacity-20"
              }`}
            >
              <p>{step.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepperStatus;
