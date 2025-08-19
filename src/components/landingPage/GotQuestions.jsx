import React, { useState } from "react";
import plusIcon from "../../assets/icons/plusIcon.png";
import cx from "classnames";

const GotQuestions = () => {
  const faqData = [
    {
      id: 1,
      question: "How do I start exploring business growth with QL One?",
      answer:
        " If you already have an account, simply log in using your registered phone number. We use a secure, password-free login with an OTP (One Time Password). Once you're in, set up your profile and head to the Growth section to discover resources, and programs made for growing your business.",
    },
    {
      id: 2,
      question: "How can QL One help improve my business efficiency?",
      answer:
        "QL One is built to make business easier. From connecting with other business owners to finding new deals and useful resources, our platform helps you save time. Whether you want to learn something new or find fresh business opportunities, we’ve got you covered",
    },
    {
      id: 3,
      question: "Can I use QL One on multiple devices?",
      answer:
        "Yes! QL One works on any device with a browser.  This means your business tools are always within reach, wherever you are. And good news: our mobile app is coming soon!",
    },
    {
      id: 4,
      question: "What features does QL One offer to help me grow my business?",
      answer:
        " Here’s what you’ll find inside:",
      answerList: [
        "Growth programs and resources – simple business training and learning tools.",
        "Exclusive MSME community – connect with other business owners.",
        "Bazaar – a place to discover and share new business opportunities.",
        "Feed – stay updated, share insights, and engage with fellow entrepreneurs."
      ],
    },
    {
      id: 5,
      question: "How do I join the MSME community on QL One?",
      answer:
        " If you're a business owner, all you need is a registered account with us. Once you're in, you’ll have access to our MSME community. Not registered yet? Just send us an email at support@qloneapp.com, and we’ll guide you step-by-step.",
    },
   
    
  ];

  const [activeQuestion, setActiveQuestion] = useState(1);

  const toggleQuestion = (id) => {
    setActiveQuestion((prevState) => (prevState === id ? null : id));
  };

  return (
    <div
      id="Faq"
      className="min-h-screen grid lg:grid-cols-2 pt-24 pb-10 "
    >
      <div className="text-[#1C1B1D] font-inter  text-[24px] md:text-[35px] xl:text-[40px] leading-[33px] md:leading-[48px] font-extrabold text-left">
         <h2>Got questions? </h2> 
         <h2>we've got answers!</h2>
      </div>
      <div className="space-y-4">
        {faqData.map(({ id, question, answer ,answerList }) => (
          <div
            key={id}
            className="my-5 bg-white p-2 sm:p-4 border border-[#F3EFE8] shadow-md shadow-[#43300A0F]  rounded-lg"
          >
            <div className="flex justify-between items-center">
              <div
                className="w-full text-left p-4 text-[14px] md:text-[22px] leading-[28px] font-medium focus:outline-none "
                
              >
                <span className="cursor-pointer" onClick={() => toggleQuestion(id)}>{question}</span>
              </div>
              <div onClick={() => toggleQuestion(id)} className="cursor-pointer">
                {activeQuestion === id ? (
                  <div className="bg-gradient-to-t from-[#EF9A19] to-[#FFC938] border-[1.5px] border-[#FFC938] text-white w-[41px] h-[41px] font-medium rounded-[8px] flex justify-center items-center">
                    <div className="w-[40%] mx-auto border-t-[2px] border-black "></div>
                  </div>
                ) : (
                  <img src={plusIcon} alt="plusIcon" />
                )}
              </div>
            </div>

            <div
              className={cx(
                "overflow-hidden transition-all duration-300 ease-in-out",
                {
                  "max-h-[400px] opacity-100": activeQuestion === id,
                  "max-h-0 opacity-0": activeQuestion !== id,
                }
              )}
            >
              <div
                className={`py-4 pl-4 pr-3 md:pr-10 text-left text-[14px] md:text-[16px] leading-[28px] ${
                  activeQuestion === id ? "opacity-100" : "opacity-0"
                }`}
              >
                {answer}

                {answerList && answerList.length > 0 && (
                  <ul className="list-disc pl-5 mt-2">
                    {answerList.map((item, index) => (
                      <li key={index} className="text-[14px] leading-[28px]">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GotQuestions;
