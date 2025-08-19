import React, { useEffect, useState } from "react";
import cx from "classnames";
import CalenderIcon, {
  CalenderIconBlue,
} from "assets/IconComponents/calenderIcon";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import TicketIcon from "assets/IconComponents/TicketIcon";
import { ScanIcon } from "assets/IconComponents/EventIcons";
import ViewTicket from "./ViewTicket";
import { useDispatch, useSelector } from "react-redux";
import { fetchEvents, updateEvents } from "@feature/slice/eventsSlice";
import noEmptyImg from "assets/icons/event/noEventImg.svg";
import { socket } from "utils/sockets/socket";
import emptyimg from "assets/images/bazaar/emptyImg.svg";
import { useModal } from "hooks/Modal";
import { ProficornPopup } from "./ProficornPopup";
import { askRsvpApi, updateEventViewed } from "services/offlineEventApi";
import { ProgramSkeletonList } from "utils/helper";

const EventRegistrationsTabs = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [eventId, setEventId] = useState(null);
  const dispatch = useDispatch();
  const { openModal, closeModal } = useModal();
  const events = useSelector((state) => state.events.events || []);
  const rsvpAllowedEvents = events?.data?.filter((event) => event.rsvpAllowed);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(()=>{
    console.log(rsvpAllowedEvents,"rsvpAllowedEvents")
    if (rsvpAllowedEvents?.length > 0) {
      const rsvpId = rsvpAllowedEvents[0]._id;
      askRsvp(rsvpId);
    }
  },[events])

  const askRsvp = async (rsvpId) => {
    try {
      setIsLoading(true);
      const response = await askRsvpApi(rsvpId);
      // console.log(response?.response?.status, "response");
      if (response?.response?.status === "YES") {
        handleEventModal(rsvpId);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.error(error, "Error asking for RSVP");
    }
  };

  useEffect(() => {
    if(activeTab === 0){
      dispatch(fetchEvents({status:'live'}));
    }
    if(activeTab === 1){
      dispatch(fetchEvents({status:'active'}));
    }
    if(activeTab === 2){
      dispatch(fetchEvents({status:'completed'}));
    }
  }, [activeTab]);


  const updateEventApi = () => {
    dispatch(fetchEvents());
  };

  useEffect(() => {
    console.log(events, "events length coming here ");
    if (events.length < 0) {
      setActiveTab(1);
      console.log(events, "events coming here inside ");
      dispatch(fetchEvents({ status: "active" }));
    }
    console.log(events, "events coming here ");
  }, [events]);

  useEffect(() => {
    socket.on("offlineEventUpdate", updateEventApi);
    socket.on("ticketStatusUpdate", updateEventApi);
    return () => {
      socket.off("offlineEventUpdate", updateEventApi);
      socket.off("ticketStatusUpdate", updateEventApi);
    };
  }, [dispatch, eventId]);

  const now = new Date();

  const tabs = [
    {
      id: "live",
      title: "Live",
    },
    {
      id: "upcoming",
      title: "Upcoming",
     
    },
    {
      id: "history",
      title: "History",
    },
  ];

  const handleEventModal = (rsvpId) => {
    openModal(
      "Event Attendance",
      <ProficornPopup closeModal={closeModal} rsvpId={rsvpId} />,
      {
        size: " w-full m-4 md:w-[700px] lg:w-[892px] !rounded-3xl overflow-hidden",
        mode: "modal",
        header: false,
      }
    );
  };

  return (
    <div className="tab-profile bg-white p-4 sm:p-6 rounded-lg shadow-md">
      <div className="flex justify-start items-center gap-x-3 mb-4 overflow-x-auto pb-2">
        {tabs.map((tab, index) => (
          <div key={tab.id}>
            <div
              onClick={() => setActiveTab(index)}
              className={cx(
                "py-2 px-4 cursor-pointer text-[#B9B9B9] border-transparent rounded-full bg-[#FFFFFF] border text-[16px] leading-[20px] font-normal whitespace-nowrap",
                {
                  "!text-[#141414] !font-bold !bg-[#F7CB57]":
                    activeTab === index,
                }
              )}
            >
              {tab.title}
              {/* {tab.events?.length > 0 && ` (${tab.events.length})`} */}
            </div>
          </div>
        ))}
      </div>
      <div className="tab-content mt-4 text-left p-2 min-h-[370px]">
        {isLoading ? (
          <ProgramSkeletonList count={3} />
        ) : events?.data?.length > 0 ? (
          events.data.map((event) => (
            <div key={event?.id}>
              <ProgramCard event={event} setEventId={setEventId} activeTab={activeTab} />
            </div>
          ))
        ) : (
          <EmptyState tab={activeTab} />
        )}
      </div>

      {eventId && (
        <ViewTicket closeModal={() => setEventId(false)} eventId={eventId} />
      )}
    </div>
  );
};

export default EventRegistrationsTabs;

const ProgramCard = ({ event, setEventId, activeTab }) => {
  const navigate = useNavigate();

  if (!event) {
    return null;
  }
  const today = moment().startOf("day");
  return (
    <div className="overflow-hidden">
      <div className="w-full mx-auto relative  rounded-lg h-full xl:h-[158px] bg-no-repeat border px-7 py-2 mb-4">
        <div className="circle-cutCard -left-5  bg-white  top-[50%]  -translate-x-1/2  "></div>
        {/* Right Circle Cut */}
        <div className="circle-cutCard -right-5 bg-white top-[50%]  translate-x-1/2 "></div>

        <div className="w-full h-full flex xl:flex-row flex-col justify-between items-center gap-3 md:gap-5 ">
          <div
            onClick={() => navigate("/event-details", { state: { event } })}
            className="flex-1 cursor-pointer flex gap-5 h-full justify-center items-center md:flex-row flex-col"
          >
            <div className="h-[115px] shrink-0 w-full md:w-[160px] border overflow-hidden flex justify-center items-center bg-white rounded-[10px] md:order-first order-last">
              {event.logo ? (
                <img
                  src={event.logo}
                  alt={event.title}
                  className="max-h-full max-w-full object-contain scale-105"
                  onError={(e) => {
                    e.target.src = emptyimg;
                  }}
                />
              ) : (
                <img
                  src={emptyimg}
                  alt={event.title}
                  className=" object-cover w-full h-full"
                />
              )}
            </div>

            <div className="flex-1 flex flex-col gap-3 md:gap-5">
              <div className="border-b pb-4 border-dashed">
                <h2 className="text-[#171A21] text-[20px] font-semibold ">
                  {event.title}
                </h2>
                <p className="text-[#737786] text-[13px] line-clamp-1">
                  {event.description}
                </p>
              </div>
              <div className="flex gap-2 items-center flex-wrap md:flex-nowrap ">
                <div className="flex gap-3 items-center ">
                  <h2> {ScanIcon}</h2>
                  <div>
                    <h1 className="text-[#171A21] font-semibold font-sm">
                      {" "}
                      {event.ticketsCount} Ticket
                      {event.ticketCount !== 1 ? "s" : ""}
                    </h1>
                    <p className="text-[#737786] text-[12px]">
                      Available to download
                    </p>
                  </div>
                  <div className="w-[1px] h-10 bg-[#D9D9D9] mx-5"> </div>
                </div>
                <DateWithCalendar
                  start={event.startDateTime}
                  end={event.endDateTime}
                />
              </div>
            </div>
          </div>

          <div className="shink-0 w-full xl:w-auto">
            {activeTab === 2 ? (
              <button
                onClick={() => navigate("/event-details", { state: { event } })}
                className="flex justify-center items-center w-full gap-x-2 bg-transparent text-black border-[1.5px] border-black  h-[40px] min-w-[200px] rounded-lg bg-[#000000]"
              >
                View Details
              </button>
            ) : (
              <button
                className={cx(
                  "flex justify-center items-center w-full gap-x-2 border-[1.5px] border-black  h-[40px] min-w-[200px] rounded-lg bg-[#000000] text-white"
                )}
                onClick={() => setEventId(event?._id)}
              >
              <TicketIcon />
                View Ticket{event.ticketsCount !== 1 ? "s" : ""}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const DateWithCalendar = ({ start, end, changeui = false }) => {
  if (!start || !end) {
    return (
      <span className="flex items-center gap-1 text-sm text-gray-700">
        <CalenderIcon width={24} height={24} color="#A2A8BD" />-
      </span>
    );
  }

  const startMoment = moment(start).startOf("day");
  const endMoment = moment(end).startOf("day");

  // Calculate inclusive days between dates
  const days = endMoment.diff(startMoment, "days") + 1;

  // Build array of day numbers for display
  const dayNumbers = [];
  for (let i = 0; i < days; i++) {
    dayNumbers.push(startMoment.clone().add(i, "days").date());
  }

  const monthYear = startMoment.format("MMMM YYYY");

  let formattedDays = "";
  if (days === 1) {
    formattedDays = `${dayNumbers[0]} ${monthYear}`;
  } else if (days === 2) {
    formattedDays = `${dayNumbers[0]} & ${dayNumbers[1]} ${monthYear}`;
  } else {
    const allButLast = dayNumbers.slice(0, -1).join(", ");
    const last = dayNumbers[dayNumbers.length - 1];
    formattedDays = `${allButLast} & ${last} ${monthYear}`;
  }

  const timeRange = `${moment(start).format("hh:mm a")} to ${moment(end).format(
    "hh:mm a"
  )}`;

  return (
    <div>
      {!changeui ? (
        <span className="flex items-center gap-3">
          <CalenderIcon width={24} height={24} color="#A2A8BD" />
          <div className="flex flex-col">
            {formattedDays} ({days} {days > 1 ? "days" : "day"})
            {/* <span className="text-[#737786] text-[12px]">{timeRange}</span> */}
          </div>
        </span>
      ) : (
        <span className="flex items-center gap-3">
          <span className="bg-[#F3F5FF] w-10 h-10 rounded-full flex justify-center items-center shrink-0">
            {/* <CalenderIcon color="#135AFF" /> */}
            {CalenderIconBlue}
          </span>

          <div className="flex flex-col text-left text-[#171A21] font-semibold">
            {formattedDays} ({days} {days > 1 ? "days" : "day"})
            {/* <span className="text-[#737786] text-[12px]">{timeRange}</span> */}
          </div>
        </span>
      )}
    </div>
  );
};

const EmptyState = ({ tab }) => {
  let title, message;

  switch (tab) {
    case 0:
      title = "No Event Registrations Yet live ";
      message =
        "You haven’t registered for any of our events. When you do,it will appear here.";
      break;
    case 1:
      title = "No Event Registrations Yet ";
      message =
        "You haven’t registered for any of our events. When you do,t will appear here.";
      break;
    case 2:
      title = "No Past Events";
      message =
        "You haven’t attended any of our events. When you do,it will appear here.";
      break;
    default:
      break;
  }

  return (
    <div className="flex flex-col gap-5 items-center justify-center h-full">
      <img src={noEmptyImg} alt="noEmptyImg" />
      <h2 className=" text-[20px] font-semibold">{title}</h2>
      <p className="text-[#8F8F8F] text-sm md:text-[16px] w-[90%] md:w-[40%] mx-auto text-center">
        {message}
      </p>
    </div>
  );
};
