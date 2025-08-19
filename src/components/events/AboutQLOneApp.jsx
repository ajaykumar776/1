import React from "react";
import tickMark from "../../assets/icons/tickmarkIcon.png";



const aboutBanner = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/icons/event/aboutBanner.svg";
const aboutImg = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/icons/event/aboutImg.svg";

const AboutQLOneApp = () => {
  const items = [
    {
      id: 1,
      text: "Access to expert knowledge and resources",
    },
    {
      id: 2,
      text: "Connecting with like-minded business owners",
    },
    {
      id: 3,
      text: "Sharing experiences and insights",
    },
  ];
  return (
    <div
      className=" rounded-xl  mt-4 text-white space-y-6 pb-5 mx-5  bg-cover bg-no-repeat  lg:h-[570px] grid lg:grid-cols-2 gap-x-3 overflow-hidden"
      style={{ backgroundImage: `url(${aboutBanner})` }}
    >
      <div className="p-5 md:p-10 mt-5 text-left space-y-5">
        <h2 className="text-[16px] md:text-[18px] lg:text-[20px] leading-[150%] text-[#FFD84D] font-normal">
          About QL One App
        </h2>
        <div className=" text-[24px] md:text-[30px] lg:text-[40px] leading-[150%] font-bold">
          <h1>The QL One App</h1>
          <h1>Empowering MSME's</h1>
        </div>

        <p className="text-base md:text-[18px] font-normal text-[#CCC] tracking-tight">
          QL One is the ultimate destination exclusively tailored for MSME
          (Micro, Small & Medium Enterprises) owners, where greatness knows no
          bounds.
        </p>

        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex items-start gap-x-3">
              <img src={tickMark} alt="ActivityIcon" className="w-6 h-6" />
              <div className="text-base leading-[130%] text-white font-medium tracking-tighter text-left">
                <p>{item.text}</p>
                {item.points && (
                  <ul className="list-disc list-inside mt-2 space-y-2">
                    {item.points.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full h-full">
        <img
          src={aboutImg}
          alt="aboutImg"
          className="w-full h-full object-cover "
        />
      </div>
    </div>
  );
};

export default AboutQLOneApp;
