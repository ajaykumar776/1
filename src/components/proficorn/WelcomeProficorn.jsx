import React, { useState } from "react";
import bg_img from "../../assets/images/bg_proficorn.svg";
import proficornImg from "../../assets/images/Proficorn.svg";
import { useNavigate } from "react-router-dom";

const WelcomeProficorn = ({ closeModal }) => {
  const [activeStep, setActiveStep] = useState(0);
  const navigate = useNavigate();
  return (
    <div
      style={{
        backgroundImage: `url(${bg_img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className={'h-[500px] md:h-[436px] rounded-3xl w-full flex items-center justify-start p-10 text-white '}
    >
      {activeStep === 0 && (
        <div className=" flex flex-col md:flex-row items-center gap-x-4 ">
          <img
            src={proficornImg}
            alt="Proficorn"
            className="w-[200px] h-[200px] object-contain"
          />
          <div className="flex flex-col items-start gap-y-4">
            <h2 className="text-[20px] md:text-[28px] font-semibold">
              Welcome to Proficorn ✨
            </h2>
            <p className=" text-base md:text-[20px] sm:w-[80%] leading-[150%]">
              Ready to make 1800+ meaningful connections before the event even
              starts?
            </p>
            <div className="flex flex-col items-start gap-y-3">
              <button
                className="bg-[#1C1C1C] w-[166px]  text-[#F6F7F9] rounded-lg text-sm py-3"
                onClick={() => setActiveStep(1)}
              >
                Next
              </button>

              <div>
                {[1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={`bg-[${i === 1 ? "#FFC938" : "#FFFFFF"}]   ${
                      i === 1 ? "opacity-100" : "opacity-20"
                    }  mx-1 inline-block w-[30px] h-1 rounded-[12px]`}
                  ></span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      {activeStep === 1 && (
        <div className="flex  flex-col items-start gap-y-5 w-full md:w-[80%]">
          <h2 className="text-[20px] md:text-[28px] font-semibold">
            How to Get Started?
          </h2>

          <p className=" text-base md:text-[20px]">
            ⭐️ Instantly search and connect with fellow attendees by name,
            email, phone, location, domain, or industry.
          </p>
          <p className=" text-base md:text-[20px]">
            ⭐ Click on 'Connect' to send a request, and when they accept,
            you'll get their WhatsApp number!
          </p>

          <div className="flex flex-col items-start gap-y-3">
            <button
              className="bg-[#1C1C1C] w-[166px]  text-[#F6F7F9] rounded-lg text-sm py-3"
              onClick={() => setActiveStep(2)}
            >
              Next
            </button>

            <div>
              {[1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={`bg-[${i === 3 ? "#FFFFFF" : "#FFC938"}]   ${
                    i === 3 ? "opacity-20" : "opacity-100"
                  }  mx-1 inline-block w-[30px] h-1 rounded-[12px]`}
                ></span>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeStep === 2 && (
        <div className=" flex flex-col md:flex-row  items-center gap-x-4 ">
          <img
            src={proficornImg}
            alt="Proficorn"
            className="w-[200px] h-[200px] object-contain"
          />
          <div className="flex flex-col items-start gap-y-4">
            <h2 className="text-[20px] md:text-[28px] font-semibold">
              Effortless Networking
            </h2>
            <p className=" text-base md:text-[20px] w-[80%] leading-[150%]">
              Start connecting now and let the magic happen ✨
            </p>
            <div className="flex flex-col items-start gap-y-3">
              <button
                className="bg-[#1C1C1C] w-[166px]  text-[#F6F7F9] rounded-lg text-sm py-3"
                onClick={() => { navigate('/proficorn'); closeModal(); }}
              >
                Get Started
              </button>

              <div>
                {[1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={`bg-[#FFC938]  mx-1 inline-block w-[30px] h-1 rounded-[12px]`}
                  ></span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WelcomeProficorn;
