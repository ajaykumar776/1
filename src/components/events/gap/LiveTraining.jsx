import React from "react";
const traningImg = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assetsassets/icons/event/programImg.svg";
const marketingImg = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assetsassets/icons/event/marketingImg.svg";
const roleClarity = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assetsassets/icons/event/roleClarity.svg";
const qaSession = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assetsassets/icons/event/qaSession.svg";
const implementation = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/assets/icons/event/implementation.svg";

const LiveTraining = () => {
  return (
    <>
      <div className="m-2 md:m-5">
        <div className="flex justify-start">
          <div className="text-left  text-[18px] md:text-2xl font-bold relative inline mb-5 ">
            <span className="bg-[#dbdafa] p-2 w-[100%] absolute bottom-0">
              {" "}
            </span>
            <span className="relative z-10">Live Training</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 xl:gap-x-10">
            <img
              src={traningImg}
              alt="traningImg"
              className="object-contain w-full h-full"
              loading="lazy"
            />
          <div className="rounded-[16px] bg-[linear-gradient(71deg,#E2E8F5_27.83%,#B5C3DE_96.46%)] lg:ml-8 p-5 text-left">
            <div>
              <h2 className="text-sm font-semibold leading-[135%] uppercase opacity-50">
                Marketing Mastery Program
              </h2>
              <div>
                <h2 className="text-sm font-semibold leading-[135%] uppercase opacity-50">
                  Live Training
                </h2>
                <h1 className="text-[24px] xl:text-[32px] font-bold leading-[135%]">
                  Lorem ipsum dolorsit amet, consectetur
                </h1>
                <p className="text-sm">
                  Learn to position yourself as an authority and build your
                  brand.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="m-2 md:m-5">
        <div className="flex justify-between items-center w-[95%]">
          <div className="flex justify-start">
            <div className="text-left text-[18px] md:text-2xl font-bold relative inline mb-5 ">
              <span className="bg-[#dbdafa] p-2 w-[100%] absolute bottom-0">
                {" "}
              </span>
              <span className="relative z-10">Master Class</span>
            </div>
          </div>
          <div className="flex justify-start">
            <div className="text-left text-[18px] md:text-2xl font-bold relative inline mb-5 ">
              <span className="bg-[#dbdafa] p-2 w-[100%] absolute bottom-0">
                {" "}
              </span>
              <span className="relative z-10">Implementation</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          <img
            src={marketingImg}
            alt="marketingImg"
            className="object-contain col-span-1"
          />
          <img src={roleClarity} alt="roleClarity" className="object-contain col-span-1" />
          <img src={qaSession} alt="qaSession" className="object-contain col-span-1" />
          <img
            src={implementation}
            alt="implementation"
            className="object-contain col-span-1"
          />
        </div>
      </div>
    </>
  );
};

export default LiveTraining;
