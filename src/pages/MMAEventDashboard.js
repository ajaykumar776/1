
import React, { useEffect, useState } from "react";
import GroundRules from "components/events/GroundRules";
import ProgramSchedule from "components/events/ProgramSchedule";
import WelcomeBusiness from "components/events/WelcomeBusiness";
import supportImg from "assets/icons/supportImg.svg";
import EventFooter from "components/shared/EventFooter";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { SupportItem } from "./OLIEventDashboard";
import MmaBanner from "components/events/MmaBanner";


const MMAEventDashboard = () => {
  const navigate = useNavigate();
  const [supportOpen, setSupportOpen] = useState(false);
  const [activeEvent, setActiveEvent] = useState({});

  const {
    auth: { user: c_user },
    dependency: { upcomingEvents },
  } = useSelector((state) => state.app);

  const fetchEvents = async () => {
    if (c_user) {
      if (upcomingEvents?.MMA) {
        setActiveEvent(upcomingEvents?.MMA);
        // setShowChatBuddy(upcomingEvents?.TPP?.buddyEnabled || false);
      }
      //  else {
      //   navigate("/home");
      // }
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [upcomingEvents]);

  return (
    <div className=" font-inter  bg-white -mt-3 pt-3  select-none">
      <>
       {/* <TTPEvent/> */}
       <MmaBanner />
        <ProgramSchedule
          programType="MMA"
          videoUrl="https://play.gumlet.io/embed/687fe563d0677e986aa87bf5"
        />
        <WelcomeBusiness programType="MMA" />
        <GroundRules />

        {activeEvent?.support?.showSection && (
          <div className="fixed  bottom-[80px] lg:bottom-[30px]  px-5 z-50 right-1 ">
            <div
              onClick={() => setSupportOpen(true)}
              className="bg-[#141414] text-white rounded-full group  cursor-pointer p-3 md:p-5 inline-flex justify-center items-center gap-x-3"
            >
              <span className="group-hover:inline hidden transition-all ease-linear duration-150">
                Support
              </span>
              <img src={supportImg} alt="supportImg" />
            </div>
          </div>
        )}
      </>

      <EventFooter />
      {supportOpen && (
        <SupportItem {...{ activeEvent, supportOpen, setSupportOpen }} />
      )}
    </div>
  );
};

export default MMAEventDashboard;
