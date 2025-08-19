import React, { useEffect, useState } from "react";
import GroundRules from "components/events/GroundRules";
import ProgramSchedule from "components/events/ProgramSchedule";
import WelcomeBusiness from "components/events/WelcomeBusiness";
import EventIframe from "components/events/EventIframe";
import supportImg from "assets/icons/supportImg.svg";
import EventFooter from "components/shared/EventFooter";
import OliBanner from "components/events/oliBanner";
import { useSelector } from "react-redux";
import supportiImage from "assets/icons/supportImage.svg";
import closeIcon from "assets/icons/close.png";
import cx from "classnames";
import useDisableScroll from "components/shared/useDisableScroll";
import { useNavigate } from "react-router-dom";


const likesBg = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/likesBg.png";

const OLIEventDashboard = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showZoomSdk, setShowZoomSdk] = useState(false);
  const navigate = useNavigate();
  const [supportOpen, setSupportOpen] = useState(false);
  const [activeEvent, setActiveEvent] = useState({});

  const {
    auth: { user: c_user },
    dependency: { upcomingEvents },
  } = useSelector((state) => state.app);

  const fetchEvents = async () => {
    if (c_user) {
      if(upcomingEvents?.OLI){
        setActiveEvent(upcomingEvents?.OLI)
      }else{
        navigate('/home')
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
              // onClick={() => setShowZoomSdk(false)}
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
          <OliBanner data={activeEvent} setShowZoomSdk={setShowZoomSdk} />
          <ProgramSchedule
            data={activeEvent?.eventTimings}
            videoUrl="https://play.gumlet.io/embed/68429a1eed94500acc389426"
            programType="OLI" 
          />
          <WelcomeBusiness programType="OLI" />
          <GroundRules />

          {/* {activeEvent?.support?.showSection && activeEvent?.support?.phone && (
            <div className="sticky bottom-[100px] flex justify-end px-5">
              <a
                href={`tel:${activeEvent.support.phone}`}
                className="bg-[#141414] text-white rounded-full p-3 inline-flex justify-center items-center gap-x-3"
              >
                Support <img src={supportImg} alt="supportImg" />
              </a>
            </div>
          )} */}
          {activeEvent?.support?.showSection && (
            <div className="sticky bottom-[100px] flex justify-end px-5 ">
              <div
                onClick={() => setSupportOpen(true)}
                className="bg-[#141414] text-white rounded-full group  cursor-pointer md:p-5 inline-flex justify-center items-center gap-x-3"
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

      <EventFooter link_type="karn" />

      {supportOpen && <SupportItem {...{ supportOpen, setSupportOpen }} />}
    </div>
  );
};

export default OLIEventDashboard;

 export const SupportItem = ({ supportOpen, setSupportOpen, activeEvent }) => {
  useDisableScroll(supportOpen);
  return (
    <div
      className={cx(
        "fixed inset-0 left-0 top-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      )}
      onClick={() => setSupportOpen(false)}
    >
      <div
        className="w-full h-auto md:max-w-[605px] bg-white relative m-3 rounded-[18px] overflow-hidden shadow-[8px_8px_20px_0px_rgba(28,28,28,0.05)] md:m-5"
        onClick={(e) => e.stopPropagation()}
      >
        <img
      onClick={() => setSupportOpen(false)}

          src={closeIcon}
          alt="close"
          className="w-5 h-5 hidden md:inline-block absolute right-4 top-4 cursor-pointer"
        />
        <div>
          <img src={likesBg} alt="likesBg" className="object-contain w-full " />
          <div className="bg-white w-[80px] md:w-[100px] h-[80px] md:h-[100px] shadow-xl relative z-10 flex justify-center items-center rounded-full mx-auto -mt-[60px] sm:-mt-[65px]">
            <img
              src={supportiImage}
              alt="supportiImage"
              className="object-contain"
            />
          </div>
        </div>
        <div className="flex flex-col space-y-3 px-5 py-5">
          <h1 className=" md:text-[18px] text-[#141414] font-semibold ">
            If you face any challenges, feel free to reach out to us
          </h1>

          <div className=" text-sm md:text-base">
            <div className=" space-y-2 text-left py-3">
              <div>
                <span className="text-[#8F8F8F]"> Email : </span>{" "}
                <a
                  href="mailto:support@quantumleap.co.in"
                  className="text-[#141414] font-medium hover:underline"
                >
                  {activeEvent?.support?.email || 'support@quantumleap.co.in'}
                </a>
              </div>
              <div>
                <span className="text-[#8F8F8F]"> Phone : </span>{" "}
                <a
                  href="tel:07969798400"
                  className="text-[#141414] font-medium cursor-pointer hover:underline"
                >
                  {activeEvent?.support?.phone || '+91 79697 98400'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
