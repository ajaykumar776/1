import React, { useState } from "react";
import AskedBg from "assets/images/bazaar/AskedBg.png";
import DownArrow from "assets/IconComponents/DownArrow";

const AskedQuestions = ({ data }) => {
  const [showSupportEmail, setShowSupportEmail] = useState(false);
  const [openIndex, setOpenIndex] = useState(0);

  const toggleQuestion = (index) => {
    setOpenIndex(index === openIndex ? null : index);
  };
  return (
    <div className="relative pb-10">
      <div className="absolute top-0 left-0 ">
        <img
          src={AskedBg}
          alt="AskedBg"
          className="object-cover w-full h-[200px] md:h-full"
        />
      </div>
      <div className="relative  ">
        <h1 className="text-[18px] md:text-xl xl:text-2xl font-semibold pt-10">
          Frequently Asked Questions
        </h1>
        <div className="bg-white w-[93%] mx-auto rounded-[20px] p-3 md:p-8 mt-4 space-y-4 border border-[#EBEBEB]">
          {data?.map((item, index) => (
            <div key={index} className="border-b p-3  text-left"   onClick={() => toggleQuestion(index)}>
              <div className="flex justify-between items-start ">
                <div
                  onClick={() => toggleQuestion(index)}
                  className="cursor-pointer text-[14px] md:text-[18px] xl:text-xl font-medium leading-[130%]"
                >
                  {item.question}
                </div>
                <DownArrow
                  // onClick={() => toggleQuestion(index)}
                  className={`transition-transform cursor-pointer duration-200 w-4 h-4 shrink-0 ${
                    openIndex === index ? "rotate-180" : "rotate-0"
                  }`}
                />
              </div>
              {openIndex === index && (
                <div className="mt-4 text-[12px] md:text-[15px] xl:text-base text-[#666666] leading-[120%] font-normal mr-2">
                  {item.answer}
                </div>
              )}
            </div>
          ))}

          <div className="flex flex-col md:flex-row gap-3 justify-center items-center pt-10 pb-5 text-base font-normal leading-[100%]">
            <span className="text-[#8F8F8F]">My question is not here</span>
            <button
              onClick={() => setShowSupportEmail(true)}
              className="rounded-lg bg-[#000] text-white py-2 px-14 md:px-5 ml-3"
            >
              Reach out to us
            </button>
          </div>
          {showSupportEmail && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
              <div className="relative bg-white rounded-lg shadow-lg p-6 w-[90%] max-w-md">
                <button
                  onClick={() => setShowSupportEmail(false)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                >
                  &#10005;
                </button>
                <h2 className="text-lg font-semibold mb-4">Contact Support</h2>
                <p className="mb-4">
                  Email us at:&nbsp;
                  <a
                    href="mailto:support@qloneapp.com"
                    className="text-blue-600 underline"
                  >
                    support@qloneapp.com
                  </a>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AskedQuestions;
