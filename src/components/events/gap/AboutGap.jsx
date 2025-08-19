import React from "react";
import aboutGapimg from "assets/icons/event/aboutGap.svg";
import aboutMbaImg from "assets/icons/event/aboutMba.svg";   
import tickMark from "assets/icons/event/blueTick.svg";

const AboutGap = ({ programType = "gap" }) => {
  const aboutGap = [
    { id: 1, text: "Learn how to generate consistent leads by implementing numerous hygiene Marketing strategies" },
    { id: 2, text: "Learn how to generate consistent leads by implementing numerous hygiene Marketing strategies" },
    { id: 3, text: "Learn to position yourself as an authority and build your brand." },
    { id: 4, text: "Learn to measure your Marketing activities and get the right return on investment." },
    { id: 5, text: "Train your team of essential skills to increase efficiency." },
    { id: 6, text: "Learn how to effectively implement the PACE system in your business." },
  ];

  const aboutMBA = [
    { id: 1, text: "Co-Creation of your Goals – Financial, Functional & Leadership " },
    { id: 2, text: "Co-Creation for your Business Model Strategy: Scalable & Profitable" },
    { id: 3, text: "Co-Creation of Relevant Strategies for Business Functions:(Focus on 2 Functional areas based on Relevance & Priority)" },
    { id: 4, text: "Marketing Strategy & Marketing Content Co-Creation" },
    { id: 5, text: "Creation of Sales Meeting Framework & Sales Interaction Map" },
    { id: 6, text: "Hiring, Developing and Designing a Performance Management System" },
    { id: 7, text: "Creation of your Management Systems and Building 2nd line of Leaders" },
    { id: 8, text: "Your Personal Accountability Partner for Implementation" },
    { id: 9, text: "Hand Holding & Support through Execution Challenges" },
    { id: 11, text: "Help you Produce Extraordinary Results" },
  ];


  let title = "";
  let items = [];
  let heroImg = aboutGapimg;            

  switch (programType.toLowerCase()) {
                        
    case "mba":
      title   = "About MBA";
      items   = aboutMBA;
      heroImg = aboutMbaImg;
      break;

    case "gap":                         
    default:
      title   = "About GAP";
      items   = aboutGap;
      heroImg = aboutGapimg;
  }

  return (
    <div className="bg-white rounded-[20px] shadow-[0px_0px_59px_rgba(0,0,0,0.1)] m-2 md:m-5">
      <div className="grid md:grid-cols-2 gap-2">
        <div className="p-5 xl:p-10 text-left">
          <h2 className="text-[#4E44E4] text-base md:text-[20px] font-semibold leading-[150%]">
            {title}
          </h2>

          <h1 className="text-[24px] md:text-[32px] font-bold">
            What you will get
          </h1>

          <div className="space-y-4 my-3">
            {items.map((item) => (
              <div key={item.id} className="flex items-start gap-x-3">
                <img src={tickMark} alt="tick mark" className="w-6 h-6 mt-1" />
                <p className="text-sm xl:text-base leading-[160%] font-normal tracking-tighter">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-3 flex items-center justify-center">
          <img src={heroImg} alt={title} className="object-contain" />
        </div>
      </div>
    </div>
  );
};

export default AboutGap;
