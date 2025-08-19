import React, { useState, useEffect } from "react";
import moment from "moment";
import CalenderIcon from "assets/IconComponents/calenderIcon";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useToast } from "components/shared/ToastManager";

const ProgramSchedule = ({
  programType = "OLI",
  videoUrl = "https://play.gumlet.io/embed/659bf9e5f9163d34725744e6",
}) => {
  const [activeEventIndex, setActiveEventIndex] = useState(null);
  const [activeEvent, setActiveEvent] = useState({});
  const [zoomLinks, setZoomLinks] = useState([]);

  const navigate = useNavigate();
    const showToast = useToast();
  
  const {
    auth: { user: c_user },
    dependency: { upcomingEvents },
  } = useSelector((state) => state.app);

  const events = activeEvent?.eventTimings || [];

  useEffect(() => {
    if (Array.isArray(events)) {
      const today = moment().format("YYYY-MM-DD");
      const todayIndex = events.findIndex(
        (event) => event && moment(event.date).format("YYYY-MM-DD") === today
      );
      if (todayIndex !== -1) {
        setActiveEventIndex(todayIndex);
      }
    }
  }, [events]);

  useEffect(() => {
    if (c_user) {
      const selectedEvent = upcomingEvents?.[programType];
      if (selectedEvent) {
        setActiveEvent(selectedEvent);
      }
    }
  }, [c_user, upcomingEvents, programType, navigate]);

  useEffect(() => {
    if (c_user?.email?.indexOf("@quantumleap.co.in") > -1) {
      setZoomLinks(activeEvent?.zoomRooms);
    } else {
      if (c_user?.bubble_ref_data?.Event_Zoom1 === "Yes") {
        setZoomLinks([activeEvent?.zoomRooms?.[0]]);
      } else if (c_user?.bubble_ref_data?.Event_Zoom2 === "Yes") {
        setZoomLinks([activeEvent?.zoomRooms?.[1]]);
      } else if (c_user?.bubble_ref_data?.Event_Zoom3 === "Yes") {
        setZoomLinks([activeEvent?.zoomRooms?.[2]]);
      }
    }
  }, [c_user, activeEvent]);

  const handleStartSessionClick = () => {
    if (c_user?.email?.indexOf("@quantumleap.co.in") > -1) {
      document
        .getElementById("eventBanner")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });

        //  showToast("Please wait for the Zoom link", "info");
    } else {
      //  showToast("Please wait for the Zoom link", "info");
      if (c_user?.bubble_ref_data?.Event_Zoom1 == "Yes") {
        window.open(activeEvent?.zoomRooms?.[0], "_blank");
      } else if (c_user?.bubble_ref_data?.Event_Zoom2 == "Yes") {
        window.open(activeEvent?.zoomRooms?.[1], "_blank");
      } else if (c_user?.bubble_ref_data?.Event_Zoom3 == "Yes") {
        window.open(activeEvent?.zoomRooms?.[2], "_blank");
      }
    }

    // window.open(link, "_blank");
    // console.log(`Zoom link clicked at index ${zoomLinks.indexOf(link)}:`, link);
  };

  return (
      <div className="grid grid-cols-12 gap-x-4 m-2 sm:m-5 py-5 ">
        <div className="col-span-12 lg:col-span-7 rounded-lg h-[340px] flex justify-center items-center order-2 lg:order-1 mt-3">
          <iframe
            width="100%"
            height="95%"
            src={videoUrl}
            title="Gumlet video player"
            frameBorder="0"
            scrolling="no"
            style={{ border: "5px solid #ffd555", borderRadius: "10px" }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          ></iframe>
        </div>

        <div className="col-span-12 lg:col-span-5 order-1 lg:order-2 mb-4 flex flex-col justify-center">
          <h2 className="text-center text-[20px] xl:text-[24px] leading-[135%] font-bold">
            <span className="text-[#5278FF]">Program</span> Schedule
          </h2>

          <div className="space-y-4 mt-4">
            {events.length > 0 ? (
              events.map((event, index) => (
                <div key={index}>
                  {activeEventIndex === index ? (
                    <div
                      onClick={() => {
                        if(activeEvent?.status === "Inactive"){
                          showToast("30 minutes before, the link will be enabled", "info");
                          return;
                        }
                        handleStartSessionClick()
                      }}
                      className="bg-[#5278FF] text-white flex justify-between cursor-pointer items-center px-3 md:px-10 rounded-lg h-[45px] md:h-[60px]"
                    >
                      <div className="flex flex-col items-start gap-x-2">
                        <span className="font-semibold text-sm">
                          Access Day {index + 1}
                        </span>
                        <span className="text-[12px] mt-1">
                          {moment(event.date).format("DD MMM YYYY")}{" "}
                          {event.startTime} - {event.endTime} IST
                        </span>
                      </div>
                      <div className={(activeEvent?.status === "Inactive") ? "hidden" : ""  }>
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM14.66 13.73L13.38 14.47L12.1 15.21C10.45 16.16 9.1 15.38 9.1 13.48V12V10.52C9.1 8.61 10.45 7.84 12.1 8.79L13.38 9.53L14.66 10.27C16.31 11.22 16.31 12.78 14.66 13.73Z"
                            fill="white"
                          />
                        </svg>
                      </div>
                    </div>
                  ) : (
                    <div className="text-[12px] xl:text-sm p-4 text-[#46586B] rounded-lg bg-[#F4F6FB] h-[45px] md:h-[60px] flex justify-center gap-x-4 items-center px-4 md:px-10">
                      <span className="text-[#141414] font-semibold">
                        Day {index + 1}
                      </span>
                      <CalenderIcon isActive={activeEventIndex === index} />
                      {moment(event.date).format("DD MMM YYYY")}{" "}
                      {event.startTime} - {event.endTime} IST
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center text-[#6F6F6F] text-sm">
                No data available
              </div>
            )}
          </div>
        </div>
      </div>
  );
};

export default ProgramSchedule;
