import React, { useEffect, useState } from "react";
import GroundRules from "components/events/GroundRules";
import ProgramSchedule from "components/events/ProgramSchedule";
import Testimonials from "components/events/Testimonials";
import WelcomeBusiness from "components/events/WelcomeBusiness";
import EventIframe from "components/events/EventIframe";
import supportImg from "assets/icons/supportImg.svg";
import PaceBuddy from "components/events/chatBuddy/PaceBuddy";
import BmaBanner from "components/events/BmaBanner";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import EventFooter from "components/shared/EventFooter";
import { SupportItem } from "./OLIEventDashboard";

const bmaData = [
  {
    id: 1,
    quote:"I learnt a great deal from coach Karan, Had I seen this 2 years ago, I would not have got cheated by franchise owner now I know how to and what to do in a business and moreover what not to do, kudos to Quantum Leap",
    name: "Ivin Dishan",
    location: "",
  },
  {
    id: 2,
    quote:"It is really an accelerator program for Independent Business Owners to operate and grow their businesses.",
    name: "Prathima Seethur",
    location: "",
  },
  {
    id: 3,
    quote: "More clarity on what to focus on as business owners which no one thought us until this time, this will save time more towards setting up right business model. thanks Mr. Karan you are simply great, and we love you.",
    name: "Purusoth Ariputhiri",
    location: "",
  },

  {
    id: 4,
    quote: "It gave me clarity and scientific steps to attain my goals and create a scalable business model. Learnt about product funnel and identifying ABCD customers. Thank you.",
    name: "Sourabh Dhole",
    location: "",
  },
  {
    id: 5,
    quote: "Great experience. A lot of things that were not working was because of gaps in the Business Model. Got a chance to learn and reflect on that during this course. Very helpful!",
    name: "Pukhraj Ranjan",
    location: " ",
  },
  {
    id: 6,
    quote: "The BMA Training helped me identify the gaps in the model and fix those with a strategy. It also helped me find my amazing customer. I’m now confident to work on the finances which was a nightmare earlier. Thank you so much Karan.",
    name: "Dr. Lakshmi Prasannakumar",
    location: "",
  },
];

const BMADashboard = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showZoomSdk, setShowZoomSdk] = useState(false);
  const navigate = useNavigate();
  const [supportOpen, setSupportOpen] = useState(false);

  const [activeEvent, setActiveEvent] = useState({});
  const [showChatBuddy, setShowChatBuddy] = useState(false);

  const {
    auth: { user: c_user },
    dependency: { upcomingEvents },
  } = useSelector((state) => state.app);

  const fetchEvents = async () => {
    if (c_user) {
      if (upcomingEvents?.BMA) {
        setActiveEvent(upcomingEvents?.BMA);
        setShowChatBuddy(upcomingEvents?.BMA?.buddyEnabled || false);
      } else {
        // navigate("/home");
      }
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [upcomingEvents]);

  return (
    <div id="eventBanner" className="font-inter bg-white  -mt-3 pt-3">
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
          <BmaBanner data={activeEvent} setShowZoomSdk={setShowZoomSdk} />

          {activeEvent?.buddyEnabled && <PaceBuddy cardItem={true} activeEvent={activeEvent} />}

          <ProgramSchedule
            programType="BMA"
            videoUrl="https://play.gumlet.io/embed/68651ab7f2cd1919beddf304?preload=false&autoplay=false&loop=false&background=false&disable_player_controls=false"
          />
          <WelcomeBusiness programType="BMA" />
          <GroundRules />
          <Testimonials data={bmaData} />
        </>
      )}

      {activeEvent?.support?.showSection && (
        <div className="fixed bottom-[100px]  px-5 z-50 right-3 md:right-10">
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

      {showChatBuddy && (
        <PaceBuddy
          isopen={showChatBuddy}
          onClose={() => setShowChatBuddy(false)}
        />
      )}
      <EventFooter />

      {supportOpen && <SupportItem {...{ supportOpen, setSupportOpen }} />}
    </div>
  );
};

export default BMADashboard;




