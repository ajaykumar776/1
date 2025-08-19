import React, { useEffect, useState } from "react";
import AboutQLOneApp from "components/events/AboutQLOneApp";
import EventBanner from "components/events/EventBanner";
import GroundRules from "components/events/GroundRules";
import ImpactStories from "components/events/ImpactStories";
import ProgramSchedule from "components/events/ProgramSchedule";
import Testimonials from "components/events/Testimonials";
import WelcomeBusiness from "components/events/WelcomeBusiness";
import ExploreNow from "components/events/ExploreNow";
import EventIframe from "components/events/EventIframe";
import gapImg from "assets/icons/event/gapImg.svg";
import mbaLogo from "assets/icons/event/mbaLogo.svg";
import supportImg from "assets/icons/supportImg.svg";
import PaceBuddy from "components/events/chatBuddy/PaceBuddy";
import EventFooter from "components/shared/EventFooter";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { SupportItem } from "./OLIEventDashboard";

const paceData = [
  {
    id: 1,
    quote:
      "The Business Pace Program has given me the tool and technique to take my business to the next level. Using this , i have not only been able to expend my business, but i have also been able to increase my team capability.",
    name: "Prasad Raju S",
    location: "Hyderabad",
  },
  {
    id: 2,
    quote:
      "PACE program was an eye opener, i got to know where am i standing in terms of business and learnt steps to create a successful business model",
    name: "Sai Chandra",
    location: "Hyderabad",
  },
  {
    id: 3,
    quote:
      "The program was a true eye opener for what i have been practising ,or to say stagnating for so long in my business. Thanks Rajiv from the bottom of my heart for directing me with the path. Stay blessed you & your excellent team.",
    name: "Hemanth",
    location: "Chandrapur",
  },

  {
    id: 4,
    quote:
      "Rajiv, your program made me break my fear to perform for perfection and also gave me a ray of hope that Business can be a clean business if we follow a system.",
    name: "Dr Rakhee",
    location: "Thane",
  },
  {
    id: 5,
    quote:
      "The program was amazing Rajiv, your understanding and analysis over business is really unmatched. The presentation and your grip and connect with the audience had been was incredible!",
    name: "Jai",
    location: " New Delhi",
  },
  {
    id: 6,
    quote:
      "Rajiv's program was Greeaaat!!! Got an amazing template and guidance on what and how to set systems and scaleup to being a very profitable business. After this session I decided to continue my journey of learning.",
    name: "Gurunatham",
    location: "Hyderabad",
  },
];

const EventDashboard = () => {
  const navigate = useNavigate();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showZoomSdk, setShowZoomSdk] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [activeEvent, setActiveEvent] = useState({});
  const [showChatBuddy, setShowChatBuddy] = useState(false);


  const {
    auth: { user: c_user },
    dependency: { upcomingEvents },
  } = useSelector((state) => state.app);

  const fetchEvents = async () => {
    if (c_user) {
      if (upcomingEvents?.PACE) {
        setActiveEvent(upcomingEvents?.PACE);
        setShowChatBuddy(upcomingEvents?.PACE?.buddyEnabled || false);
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
      {showZoomSdk && (
        <div
          className={`${
            isFullscreen ? "fixed" : "absolute"
          } top-0 left-0 right-0 bottom-0 z-[60] flex flex-col gap-2 bg-white rounded-lg p-2  border-2 border-red-500`}
        >
          <div className="flex gap-2 w-full justify-end">
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="bg-white/90 hover:bg-white text-gray-800 px-4 py-2 rounded-lg shadow-md transition-colors"
            >
              {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            </button>
            <button
              onClick={() => setShowZoomSdk(false)}
              className="bg-white/90 hover:bg-white text-gray-800 px-4 py-2 rounded-lg shadow-md transition-colors"
            >
              Close
            </button>
          </div>
          <div className="w-full h-full">
            <EventIframe data={activeEvent} setShowZoomSdk={setShowZoomSdk} />
          </div>
        </div>
      )}

      {!showZoomSdk && (
        <>
          <EventBanner setShowZoomSdk={setShowZoomSdk} />

          {activeEvent?.buddyEnabled && <PaceBuddy cardItem={true} activeEvent={activeEvent} />}

          {activeEvent?.enableSection && (
            <ExploreNow
              image={mbaLogo}
              title=""
              description="The next big step in your success story starts here"
              link="/event/mba"
            />
          )} 

          <ProgramSchedule programType="PACE" videoUrl="https://play.gumlet.io/embed/685a40ba54ab24a41a34bfc2" />
          <WelcomeBusiness programType="PACE" />
          <GroundRules />
          <AboutQLOneApp />
          <ImpactStories />
          <Testimonials data={paceData} />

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
      )}

      <EventFooter />
      {supportOpen && <SupportItem {...{ activeEvent, supportOpen, setSupportOpen }} />}

      { showChatBuddy && (
        <PaceBuddy
          showChatBuddy={showChatBuddy}
          onClose={() => setShowChatBuddy(false)}
          activeEvent={activeEvent}
        />
      )}
    </div>
  );
};

export default EventDashboard;
