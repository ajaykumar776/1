import AboutGap from "components/events/gap/AboutGap";
import LiveTraining from "components/events/gap/LiveTraining";
import MABLiveTraining from "components/events/mba/MABLiveTraining";
import MbaBanner from "components/events/mba/MbaBanner";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const MBAProgram = () => {
  const [activeEvent, setActiveEvent] = useState({});

  const {
    auth: { user: c_user },
    dependency: { upcomingEvents },
  } = useSelector((state) => state.app);

  const fetchEvents = async () => {
    if (c_user) {
      if (upcomingEvents?.MMP) {
        setActiveEvent(upcomingEvents?.MMP);
      }
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [upcomingEvents]);

  useEffect(() => {
    const element = document.getElementById("MBAUpSellSection");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);
 
  return (
  <div id="MBAUpSellSection">
      <div className=" font-inter  bg-white min-h-[91vh]   -mt-3 pt-3 md:pb-5 " >
      <MbaBanner activeEvent={activeEvent} />
      {/* <LiveTraining /> */}

      <MABLiveTraining />
      <AboutGap programType="mba" />

      {/* Fixed Bottom Section - Inside Parent Max Width */}
      {activeEvent?.enablePayment && (
        <div className="w-full mx-auto relative lg:sticky -bottom-4 bg-white shadow-[0px_-16px_51px_0px_rgba(0,0,0,0.08)] py-4  lg:-mb-3 px-5 lg:px-10 z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-y-4">
            {/* Pricing Details */}
            <div className="text-left text-base xl:text-[20px] font-normal">
              <h2>
                Total Amount: <span className="font-bold">{activeEvent?.price?.actual}</span>/- +
                GST
              </h2>
              <h2>
                Deposit: <span className="font-bold">{activeEvent?.price?.deposit}</span>/-
              </h2>
            </div>

            {/* Payment Button */}
            <a
              href={activeEvent?.payment_link}
              target="_blank">
              <button className="rounded-lg border-[1.5px] border-white/40 bg-gradient-to-r from-[#EF9A19] via-[#F4B400] to-[#FFC938] text-[18px] xl:text-[22px] text-[#141414] font-bold px-6 py-3">
                Pay {activeEvent?.price?.deposit}/-
              </button>
            </a>
          </div>
        </div>
       )} 
      <div className="h-[100px] block lg:hidden"></div>
    </div>
  </div>
  );
};

export default MBAProgram;

