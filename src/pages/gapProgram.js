import AboutGap from "components/events/gap/AboutGap";
import GrowthBanner from "components/events/gap/GrowthBanner";
import LiveTraining from "components/events/gap/LiveTraining";
import React from "react";

const GapProgram = () => {
  return (
      <div className="max-w-[1220px] w-full bg-white mx-auto font-inter pt-10  h-[92vh] relative overflow-y-auto">
        <GrowthBanner />
        <LiveTraining />
        <AboutGap />

        {/* Fixed Bottom Section - Inside Parent Max Width */}
        <div className="w-full max-w-[1220px] mx-auto lg:sticky  !bottom-0  bg-white shadow-[0px_-16px_51px_0px_rgba(0,0,0,0.08)] py-3 px-5 lg:px-10 z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-y-4">
            {/* Pricing Details */}
            <div className="text-left text-base xl:text-[20px] font-normal">
              <h2>
                Total Amount: <span className="font-bold">₹ 99,999</span>/- + GST
              </h2>
              <h2>
                Deposit: <span className="font-bold">₹ 14,750</span>/-
              </h2>
            </div>

            {/* Payment Button */}
            <div>
              <button className="rounded-lg border-[1.5px] border-white/40 bg-gradient-to-r from-[#EF9A19] via-[#F4B400] to-[#FFC938] text-[18px] xl:text-[22px] text-[#141414] font-bold px-6 py-3">
                Pay ₹ 14,750
              </button>
            </div>
          </div>
        </div>
      </div>
  );
};

export default GapProgram;
