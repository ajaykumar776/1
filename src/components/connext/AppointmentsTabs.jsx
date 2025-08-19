import React, { useEffect, useRef, useState } from "react";
import moment from "moment";
import { getAllAppointments, appointmentAction } from "services/connextApi";
import emptyImg from "../../assets/images/EmptyAppointment.svg";
import clockIcon from "../../assets/icons/clockIcon.svg";
import clenderIcon from "../../assets/icons/calendarIcon.svg";
import locationIcon from "../../assets/icons/locationIcon.svg";
import indusrtIcon from "../../assets/icons/industryIconA.svg";
import useClickOutside from "hooks/useClickOutside";
import DownArrow from "assets/IconComponents/DownArrow";
import { useNavigate } from "react-router-dom";
import { useToast } from "components/shared/ToastManager";
import BookAppointment from "components/bazaar/seller/BookAppointment";
import AchiverIcon from "../../assets/icons/AchiverIcon.svg";
import AcceleratorIcon from "assets/icons/Accelerator.svg";
import ViewMoreOnVisible from "components/shared/ViewMoreOnVisible";

const EmptySet = ({ message = "You do not have any appointments yet!" }) => (
  <div className="flex flex-col items-center justify-center w-[300px] h-[300px] mx-auto gap-4">
    <img src={emptyImg} alt="empty" />
    <p className="text-[#5c5c5c] text-sm sm:text-base">{message}</p>
  </div>
);

const SkeletonCard = () => (
  <div className="animate-pulse p-4 border rounded-lg bg-white shadow-sm mb-4 flex gap-4 items-center">
    <div className="w-16 h-16 bg-gray-300 rounded-full" />
    <div className="flex-1 space-y-2">
      <div className="h-4 bg-gray-200 rounded w-1/2" />
      <div className="h-3 bg-gray-100 rounded w-1/3" />
      <div className="h-3 bg-gray-100 rounded w-1/4" />
    </div>
  </div>
);

const AppointmentsTabs = ({ setTab = 'requests'}) => {
  const [activeTab, setActiveTab] = useState(setTab);
  const [counts, setCounts] = useState({
    upcoming: 0,
    requests: 0,
    completed: 0,
  });
  const [loadingTab, setLoadingTab] = useState(false);

  const tabs = [
    { id: "upcoming", label: `Upcoming (${counts.upcoming})` },
    { id: "requests", label: `Requests (${counts.requests})` },
    { id: "history", label: `History (${counts.completed})` },
  ];

  const handleTabChange = (tabId) => {
    setLoadingTab(true);
    setActiveTab(tabId);
    setTimeout(() => setLoadingTab(false), 50); // Trigger loading for a brief moment
  };

  return (
    <div>
      <div className="flex gap-4 border-b mx-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`px-4 py-2 text-sm md:text-base transition-all duration-200 ${activeTab === tab.id
              ? "border-b-2 border-[#F7CB57] text-[#000000] font-medium"
              : "text-[#A4A2A0] border-b-2 border-transparent font-medium"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-lg shadow-sm p-2">
        {loadingTab ? (
          [...Array(3)].map((_, i) => <SkeletonCard key={i} />)
        ) : (
          <AppointmentList
            status={
              activeTab === "history"
                ? "completed"
                : activeTab === "requests"
                  ? "requests"
                  : "upcoming"
            }
            setCounts={setCounts}
          />
        )}
      </div>
    </div>
  );
};

const AppointmentList = ({ status, setCounts }) => {
  const [appointments, setAppointments] = useState([]);

  // const [page, setPage] = useState(1);
  // const [hasMore, setHasMore] = useState(true);

  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
  });
  

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAppointments(1, true);
  }, [status]);

  const fetchCounts = async () => {
    try {
      const [upcomingRes, requestsRes, completedRes] = await Promise.all([
        getAllAppointments({ status: "upcoming", limit: 1 }),
        getAllAppointments({ status: "requests", limit: 1 }),
        getAllAppointments({ status: "completed", limit: 1 }),
      ]);

      setCounts({
        upcoming: upcomingRes?.response?.totalCount || 0,
        requests: requestsRes?.response?.totalCount || 0,
        completed: completedRes?.response?.totalCount || 0,
      });
    } catch (error) {
      console.error("Error fetching counts:", error);
    }
  };

  useEffect(() => {
    fetchCounts();
  }, [appointments]);

  const fetchAppointments = async (pageNum = 1, reset = false) => {
    if (loading) return; // Prevent duplicate calls
    // console.log(`Fetching ${status} appointments...`);
    try {
      setLoading(true);
      const res = await getAllAppointments({ status, page: pageNum, limit: 5 });
      const data = res?.response?.data || res?.response?.data || [];

      reset
        ? setAppointments(data)
        : setAppointments((prev) => [...prev, ...data]);
      // Use currentPage and totalPages from response for reliability
      const currentPage = res?.response.currentPage || pageNum;
      const totalPages = res?.response.totalPages || 1;

      setPagination({ page: currentPage, totalPages });


      if (setCounts && reset) {
        setCounts((prev) => ({
          ...prev,
          [status]: res?.response.totalCount ?? data.length,
        }));
      }
    } catch (err) {
      console.error(`Error fetching ${status} appointments`, err);
    } finally {
      setLoading(false);
    }
  };
  

  const handleRemove = (id) => {
    setAppointments((prev) => prev.filter((item) => item._id !== id));
    setCounts?.((prev) => ({
      ...prev,
      [status]: Math.max((prev[status] || 1) - 1, 0),
    }));
  };

  const handleBookAppointmentAction = () => {
    fetchAppointments(1, true);
  };

  return (
    <div>
      {loading && appointments.length === 0 ? (
        [...Array(3)].map((_, i) => <SkeletonCard key={i} />)
      ) : appointments.length ? (
        appointments.map((appt, i) => (
          <SetCard key={i} data={appt} onRemove={handleRemove} handleBookAppointmentAction={handleBookAppointmentAction} />
        ))
      ) : (
        <EmptySet />
      )}

        {pagination.page < pagination.totalPages && !loading && (
          <ViewMoreOnVisible
            elementID="ConnectionsMainContent"
            callBack={() => {
              fetchAppointments(pagination.page + 1);
            }}
          />
        )}
    </div>
  );
};


const SetCard = ({ data, onRemove, handleBookAppointmentAction }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [isAppoinmentForm, setisAppoinmentForm] = useState(false);
  const [FormType, setFormType] = useState("Reschedule Appointment");

  const dropdownRef = useRef(null);
  useClickOutside(dropdownRef, () => setIsOpen(false));
  const showToast = useToast();

  const handleScheduleAppointment = (value) => {
    setFormType(value);
    setisAppoinmentForm(true);
  };
  const handleAction = async (actionType) => {
    try {
      setActionLoading(true);
      if (actionType === "reschedule" || actionType === "Schedule") {
        showToast(`${actionType} functionality is not implemented yet`, "info");
      }
      const result = await appointmentAction({
        actionType,
        appointmentId: data._id,
      });
      if (result.status) {
        showToast(result.message, "success");
        if (["accept", "reject", "withdraw"].includes(actionType)) {
          onRemove?.(data._id);
          setIsOpen(false);
        }
      } else {
        showToast(result.message, "error");
      }
    } catch (err) {
      console.error("Action failed", err);
      showToast("Something went wrong! Please try again Later", "error");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="bg-white relative rounded-lg border border-[#E0E0E0] p-4 flex flex-col sm:flex-row justify-between items-center mb-3">
      <div className="flex gap-4 items-start">
        <div className="w-16 relative h-16 rounded-full bg-gray-200  flex items-center justify-center shrink-0">
          {data?.user?.profile_url ? (
            <img
              src={data?.user?.profile_url}
              alt="profile"
              className="w-16 h-16 rounded-full overflow-hidden object-cover"
            />
          ) : (
            <div className="text-2xl font-bold">
              {data?.user?.fname?.[0]}
              {data?.user?.lname?.[0]}
            </div>
          )}

          {data?.user?.label === "Achiever" && (
            <img
              src={AchiverIcon}
              alt="AchiverIcon"
              className="absolute -bottom-1 right-0"
            />
          )}
          {data?.user?.label === "Accelerator" && (
            <img
              src={AcceleratorIcon}
              alt="AchiverIcon"
              className="absolute bottom-0 right-0"
            />
          )}
        </div>

        <div className="space-y-1 pr-2">
          <h2 className="text-base font-semibold cursor-pointer underline" onClick={() => navigate(`/connext-profile/${data?.user?.id}`)}>{data?.user?.full_name}</h2>
          <div className="flex items-center">
            <img src={indusrtIcon} alt="indusrtIcon" className="w-4 h-4 mr-1" />
            <span className="line-clamp-1 " title={data?.user?.industry}>
              {data?.user?.industry}
            </span>
          </div>
          <div className="flex items-center group">
            <img
              src={locationIcon}
              alt="location"
              className="w-4 h-4 mr-1 opacity-65"
            />
            <span className="line-clamp-1 " title={data?.user?.location}>
              {data.user.location}
            </span>
          </div>
          <div className="inline-flex gap-3 bg-[#ADC4FF80] py-1 px-2 rounded-md">
            <div className="flex items-center text-sm gap-1">
              <img src={clenderIcon} className="w-4 h-4 mr-1 opacity-60" />
              {moment(data.appointment_date_time).format("ddd, MMM D, YYYY")}
            </div>
            <div className="flex items-center text-sm gap-1">
              <img src={clockIcon} className="w-4 h-4 mr-1" />
              {data?.time}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 sm:mt-0 flex flex-col gap-2 items-center shrink-0">
        {data.status === "requests" ? (
          data.appointment_type === "sent" ? (
            <div className="flex gap-2 flex-col">
              <button
                disabled={actionLoading}
                className="border border-[#141414] px-4 py-2 rounded-full text-sm font-medium"
                onClick={() => handleAction("withdraw")}
              >
                {actionLoading ? "Processing..." : "Withdraw"}
              </button>
            </div>
          ) : (
            <div className="flex gap-2 flex-col">
              <div className="relative" ref={dropdownRef}>
                <button
                  className="border border-[#141414] px-4 py-2 rounded-full text-sm font-medium flex gap-2"
                  onClick={() => setIsOpen(!isOpen)}
                  disabled={actionLoading}
                >
                  {actionLoading ? "Processing..." : "Take action"}{" "}
                  <DownArrow />
                </button>
                {isOpen && !actionLoading && (
                  <div className="absolute top-10 w-full right-0 bg-white border border-[#141414] rounded-xl z-10">
                    <ul className="flex flex-col space-y-2 p-2">
                      <li
                        className="cursor-pointer"
                        onClick={() => handleAction("accept")}
                      >
                        Accept
                      </li>
                      <li
                        className="cursor-pointer"
                        onClick={() => handleAction("reject")}
                      >
                        Reject
                      </li>

                      <li
                        className="cursor-pointer border-black text-black"
                        onClick={() =>
                          handleScheduleAppointment("Reschedule Appointment")
                        }
                      >
                        Reschedule
                      </li>

                    </ul>
                  </div>
                )}
              </div>
            </div>
          )
        ) : data.status === "upcoming" ? (


          <div className="flex gap-2 flex-col">
            {(() => {
              const appointmentTime = moment(data?.appointment_date_time);
              const isJoinTime = moment().isAfter(appointmentTime.subtract(15, "minutes"));

              if (!isJoinTime) {

                return (
                  <button
                    className="border border-[#141414] px-4 py-2 rounded-full text-sm font-medium border-black text-black"
                    onClick={() => handleScheduleAppointment("Reschedule Appointment")}
                  >
                    Reschedule
                  </button>
                );
              } else {
                // Within 15 min of appointment or after → show Join
                return (
                  <a
                    href={data?.user?.meeting_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#141414] px-4 py-2 rounded-full text-sm font-medium text-center"
                  >
                    Join
                  </a>
                );
              }
            })()}

            <button
              className="px-4 py-2 rounded-full text-sm font-medium"
              onClick={() =>
                navigate(`/chat?type=direct&userId=${data.user?.id}`)
              }
            >
              Message
            </button>
          </div>


        ) : (
          <div className="flex gap-2 flex-col">
            <button
              className="border border-[#141414] px-4 py-2 rounded-full text-sm font-medium"
              onClick={() => handleScheduleAppointment("Book Appointment")}
            >
              Schedule
            </button>
            <button
              className="px-4 py-2 rounded-full text-sm font-medium"
              onClick={() =>
                navigate(`/chat?type=direct&userId=${data.user?.id}`)
              }
            >
              Message
            </button>

            <div className="absolute top-1 right-1  text-[9px]">
              <div className="flex items-center gap-x-2">
                {data.status && (
                  <div className="flex items-center bg-[#FFECC04D] text-[#ee093b] rounded-full py-1 px-1">
                    {data.status}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>


      <div className="absolute top-2 right-1  text-[12px]">
        {data.status === "requests" ? (
          <div className="flex items-center gap-x-2">
            {data.isRescheduled && (
              <div className="flex items-center bg-[#FFECC04D] text-[#EEA909] rounded-full py-1 px-2">
                Rescheduled
              </div>
            )}
            {data.appointment_type === "sent" ? (
              <div className="flex items-center text-[#128C2E] bg-[#D1FDDB] rounded-full py-1 px-2 ">
                Sent
              </div>
            ) : (
              <div className="flex items-center bg-[#FFECC04D] text-[#EEA909] rounded-full py-1 px-2">
                Received
              </div>
            )}
          </div>
        ) : (
          ""
        )}

        {data.status === "upcoming" ? (
          <div className="flex items-center gap-x-2  text-[9px]">
            {data.appointment_type === "sent" ? (
              <div className="flex items-center text-[#128C2E] bg-[#D1FDDB] rounded-full  py-1 px-1 ">
                Sent
              </div>
            ) : (
              <div className="flex items-center bg-[#FFECC04D] text-[#EEA909] rounded-full py-0 px-2">
                Received
              </div>
            )}
          </div>
        ) : (
          ""
        )}
      </div>

      {isAppoinmentForm && (
        <BookAppointment
          // {...{ bookAppointment, setBookAppointment }}
          recipientId={data.user?.id}
          recipientName={data.user?.full_name  || data.user?.fname + " " + data.user?.lname}
          Modaltype={FormType}
          onClose={() => {
            setisAppoinmentForm(false);
            handleBookAppointmentAction();
          }}
          isOpen={isAppoinmentForm}
          coming_from="connext"
          appoointment_data={FormType === "Reschedule Appointment" ? data : null}
        />
      )}
    </div>
  );
};
export default AppointmentsTabs;
