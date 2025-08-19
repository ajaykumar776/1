import React, { useEffect, useState } from "react";
import GroundRules from "components/events/GroundRules";
import ProgramSchedule from "components/events/ProgramSchedule";
import Testimonials from "components/events/Testimonials";
import WelcomeBusiness from "components/events/WelcomeBusiness";
import ExploreNow from "components/events/ExploreNow";
import EventIframe from "components/events/EventIframe";
import mbaLogo from "assets/icons/event/mbaLogo.svg";
import supportImg from "assets/icons/supportImg.svg";
import PaceBuddy from "components/events/chatBuddy/PaceBuddy";
import MmpBanner from "components/events/mmpBanner";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import EventFooter from "components/shared/EventFooter";
import { SupportItem } from "./OLIEventDashboard";
import AboutQLOneApp from "components/events/AboutQLOneApp";
import ImpactStories from "components/events/ImpactStories";

const MmpData = [
  {
    id: 1,
    quote:
      "I didn’t know about marketing what to do what not to do and now i have learnt a lot. Marketing Mastery Program is a one stop destination for many entrepreneur’s like me, this is what i have been looking for.",
    name: "Satish Bethina",
    location: "",
  },
  {
    id: 2,
    location: "",
    quote:
      "The Marketing Mastery Program gave me a crystal clear direction on the diverse strategies and most importantly how others have implemented them. Has opened up my mind to a lot of blockages that I had previously and now I can see a stronger and clear pathway ahead. Thank you so much.",
    name: "Sankash Narvekar",
  },
  {
    id: 3,
    location: "",
    name: "Himanshu Mody",
    quote:
      "Got a detailed perspective on what it takes to build a marketing system , what are the various options and parameters to select the right method. Realising that word of mouth is not enough is my biggest take away from this program. I now have the confidence to build strong Marketing and Sales system in my company.",
  },

  {
    id: 4,
    location: "",
    quote:
      "It has given me the much needed clarity to create and implement Marketing strategies for my business.",
    name: "Swwapnil Saali",
  },
  {
    id: 5,
    location: "",
    name: "Vigneshwaran Madhavan",
    quote:
      "Some strategies really a game-changer in our business. Marketing Mastery Program gives us a different path to success than we already are.",
  },
  {
    id: 6,
    location: "",
    quote:
      "The Marketing Mastery Program was an eye- opener. it showed me the path ahead to generate leads effortlessly. Thank you Quantum Leap. I have never seen such impactful coaching ever. I recommend Quantum Leap to every entrepreneur.",
    name: "Balkrishna Kamat",
  },
];

const MMPDashboard = () => {
  const navigate = useNavigate();

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showZoomSdk, setShowZoomSdk] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [activeEvent, setActiveEvent] = useState({});

  const {
    auth: { user: c_user },
    dependency: { upcomingEvents },
  } = useSelector((state) => state.app);

  const fetchEvents = async () => {
    if (c_user) {
      if (upcomingEvents?.MMP) {
        setActiveEvent(upcomingEvents?.MMP);
      } else {
        navigate("/home");
      }
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [upcomingEvents]);

  return (
    <div
      id="eventBanner"
      className=" font-inter  bg-white -mt-3 pt-3  select-none"
    >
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
          <MmpBanner />

          {activeEvent?.buddyEnabled && (
            <PaceBuddy cardItem={true} activeEvent={activeEvent} />
          )}

           {activeEvent?.enableSection && ( 
            <ExploreNow
              image={mbaLogo}
              title=""
              description="The next big step in your success story starts here"
              link="/mmp-event/mba"
            />
           )} 

          <ProgramSchedule
            videoUrl="https://play.gumlet.io/embed/65bf4fa87b739aad128321bc?preload=false&autoplay=false&loop=false&background=false&disable_player_controls=false"
            programType="MMP"
            data={activeEvent?.eventTimings}
          />
          <WelcomeBusiness programType="MMP" />
          <GroundRules />
          {/* <AboutQLOneApp /> */}
          {/* <ImpactStories /> */}
          <Testimonials data={MmpData} />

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
      {supportOpen && (
        <SupportItem {...{ activeEvent, supportOpen, setSupportOpen }} />
      )}
    </div>
  );
};

export default MMPDashboard;



