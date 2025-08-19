import React, { useEffect, useState } from "react";
import searchIcon from "assets/icons/searchIcon.svg";
import crossIcon from "assets/icons/cancelIcon.svg";
import bestBgImg from "assets/images/bazaar/bestBgImg.png";
import noAppoinmetnImg from "assets/images/noAppointment.svg";
import AppointmentCard from "./AppointmentCard";
import {
  getAllSellerAppointments,
  rescheduleAppointment,
} from "services/bazaarApi";
import { appointmentAction } from "services/connextApi";
import { useToast } from "components/shared/ToastManager";
import Explorebg from "assets/images/bazaar/Explorebg.png";
import { useLocation } from "react-router-dom";

const TAB_CONFIG = [
  { label: "Upcoming", key: "upcoming" },
  { label: "Requests", key: "requests" },
  { label: "History", key: "completed" },
];

const Appointment = ({ type = "buyer" }) => {
  const [appointmentCounts, setAppointmentCounts] = useState({
    upcoming: 0,
    requests: 0,
    completed: 0,
  });

  const showToast = useToast();
  const [activeTab, setActiveTab] = useState(1);
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  const getStatusParams = () => {
    const tabStatusMap = [
      { status: "upcoming", type: type, is_bazaar: true },
      { status: "requests", type: type, is_bazaar: true },
      { status: "completed", type: type, is_bazaar: true },
    ];
    return tabStatusMap[activeTab] || tabStatusMap[0];
  };

  const fetchAppointmentCounts = async () => {
    console.log("Fetching appointment counts...", type);
    try {
      const statuses = ["requests", "upcoming", "completed"];
      const promises = statuses.map((status) =>
        getAllSellerAppointments({
          status,
          type: type,
          is_bazaar: true,
          limit: 10000,
          page: 1,
        })
      );

      const [requestsRes, upcomingRes] = await Promise.all(promises);
      console.log("Appointment counts response:", requestsRes, upcomingRes);
      const getCount = (response) =>
        response?.response?.data?.filter(
          (item) =>
            item.appointment_type === "received" ||
            item.appointment_type === "sent"
        )?.length || 0;

      setAppointmentCounts({
        requests: getCount(requestsRes),
      });
    } catch (error) {
      console.error("Failed to fetch appointment counts", error);
    }
  };

  const fetchAppointments = async (isLoadMore = false, currentPage = page) => {
    setLoading(true);
    try {
      const params = {
        ...getStatusParams(),
        limit: 10,
        page: currentPage,
        ...(searchTerm.trim() && { search: searchTerm.trim() }),
      };

      const { response } = await getAllSellerAppointments(params);
      const newAppointments = response.data.map((item) => ({
        id: item._id,
        serviceInfo: item.Service_information.map((service) => ({
          title: service.title || "N/A",
          service_img: service.images?.[0] || "",
          category: service.industry || "N/A",
        })),
        userInfo: {
          user_id: item.user.id,
          name: item.user.full_name || "N/A",
          user_profile_img: item.user.profile_url || "",
          meeting_link: item.user.meeting_link || "",
        },
        date: item.date,
        time: item.time,
        appointmentDateTime: new Date(item.appointment_date_time),
        status: item.status,
        isRescheduled: item.isRescheduled,
        isRescheduledByMe: item.isRescheduledByMe,
        isReceived: item.appointment_type === "received",
        org_data: item,
        org_service_data: item.Service_information[0],
      }));

      setAppointments((prev) =>
        isLoadMore ? [...prev, ...newAppointments] : newAppointments
      );
      setHasMore(response.data.totalPages > currentPage);
    } catch (error) {
      console.error("Error fetching appointments:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchAppointmentCounts();
  }, [type, appointments, activeTab]);

  // Sync active tab with URL hash on load
  useEffect(() => {
    const hash = location.hash.replace("#", "");
    const newActiveTab = TAB_CONFIG.findIndex((tab) => tab.key === hash);
    if (newActiveTab !== -1) {
      setActiveTab(newActiveTab);
    } else {
      setActiveTab(1); // Default tab
    }
  }, [location.hash]);

  useEffect(() => {
    setPage(1);
    fetchAppointments(false, 1);
  }, [activeTab, searchTerm]);

  const handleViewMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchAppointments(true, nextPage);
  };

  const clearSearch = () => setSearchTerm("");

  const handleAppointmentAction = async (
    appointmentId,
    eventType,
    data = null
  ) => {
    const params = {
      appointmentId: appointmentId,
      actionType: eventType,
    };
    try {
      const result = await appointmentAction(params);
      if (result.status) {
        showToast(result.message, "success");
        fetchAppointments(false, 1);
      } else {
        showToast(result.message, "error");
        fetchAppointments(false, 1);
      }
    } catch (error) {
      console.error("Error performing action on appointment:", error);
      showToast(
        "Error performing action on appointment. Please try again.",
        "error"
      );
    }
  };

  const isJoinButtonEnabled = (appointmentDateTime) => {
    const now = new Date();
    const timeDiffMins = (appointmentDateTime - now) / (1000 * 60);
    return timeDiffMins <= 15;
  };

  const handleRescheduleClick = async (appointmentId, data) => {
    try {
      const result = await rescheduleAppointment(appointmentId, data);
      if (result.status) {
        showToast(result.message, "success");
        fetchAppointments(false, 1);
      } else {
        showToast(result.message, "error");
      }
    } catch (error) {
      console.error("Error performing action on appointment:", error);
      showToast(
        "Error performing action on appointment. Please try again.",
        "error"
      );
    }
  };

  const NoDataFound = () => (
    <div className="flex flex-col items-center justify-center  mt-10 ">
      <img src={noAppoinmetnImg} alt="No appointments" />
      <h2 className="text-xl font-semibold">No appointments yet</h2>
      <p className="text-gray-500 mt-2 text-center">
        Once a {type === "buyer" ? "seller" : "buyer"} has booked an appointment
        with you, it will appear here.
      </p>
    </div>
  );

  const AppointmentSkeleton = () => (
    <div className="border border-gray-200 rounded-xl mt-5 p-4 animate-pulse">
      <div className="flex gap-5">
        <div className="w-[184px] h-[120px] bg-gray-300 rounded-lg" />
        <div className="flex-1 space-y-4">
          <div className="h-5 bg-gray-300 rounded w-3/4" />
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gray-300 rounded-full" />
              <div className="h-4 bg-gray-300 rounded w-24" />
            </div>
            <div className="flex gap-2 items-center">
              <div className="h-4 bg-gray-300 rounded w-16" />
              <div className="h-4 bg-gray-300 rounded w-12" />
            </div>
          </div>
          <div className="flex gap-4">
            <div className="h-10 w-[160px] bg-gray-300 rounded-lg" />
            <div className="h-10 w-[160px] bg-gray-300 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative pb-10 bg-[#F9F9F9] h-full  max-w-[1220px] mx-auto">
      <div className="absolute top-0 left-0 h-[100px] md:h-[150px] w-full">
        <img
          //   src={bestBgImg}
          src={type == "buyer" ? bestBgImg : Explorebg}
          alt="Header background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative pt-2 md:pt-5 ">
        <div className="max-w-[804px] space-y-3 mx-auto pl-4">
          <div className="py-5">
            <h1 className="text-[18px] md:text-xl xl:text-2xl font-semibold">
              Find your appointments here
            </h1>
            <p className="hidden md:inline text-[14px] xl:text-base mt-4 font-normal">
              {type === "buyer"
                ? "Once an appointment is booked with the seller, it shows up here"
                : "Whenever a buyer books an appointment for your service or product, it will be displayed here"}
            </p>
          </div>
          <div className="bg-white max-w-[624px] relative rounded-full p-2 flex w-[95%] mx-auto justify-between items-center border border-gray-300 focus-within:border-transparent focus-within:ring-1 focus-within:ring-[#EF9A19] focus-within:ring-offset-2 focus-within:ring-offset-white h-[40px] md:h-[52px]">
            <input
              type="text"
              placeholder={
                type === "buyer"
                  ? "Search by seller name"
                  : "Search by buyer name"
              }
              className="text-[12px] md:text-[16px] font-normal w-full outline-none pl-4"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm ? (
              <img
                src={crossIcon}
                alt="clearsearch"
                className="cursor-pointer"
                onClick={clearSearch}
              />
            ) : (
              <div className="md:bg-[#EF9A19] shrink-0 rounded-full flex justify-center items-center p-2 cursor-pointer ml-2">
                <img
                  src={searchIcon}
                  alt="search icon"
                  className="object-contain w-5 h-5"
                />
              </div>
            )}
          </div>
        </div>

        <div className="px-8 mt-5 text-left bg-[#F9F9F9] pb-10">
          {/* Tabs */}
          <div className="flex space-x-3 mb-5">
            {TAB_CONFIG.map((tab, index) => (
              <button
                key={tab.key}
                className={`relative px-4 py-2 flex items-center rounded-lg text-sm cursor-pointer shadow-sm border border-gray-300 whitespace-nowrap ${
                  activeTab === index ? "bg-black text-white" : "text-[#666666]"
                }`}
                onClick={() => setActiveTab(index)}
              >
                {tab.label}
                {appointmentCounts[tab.key] > 0 && (
                  <span className="bg-[#EB4143] ml-2 rounded-full w-6 h-6 flex items-center text-sm font-light justify-center text-white">
                    {appointmentCounts[tab.key]}
                  </span>
                )}
              </button>
            ))}
          </div>

          {loading && page === 1 ? (
            // Show skeletons only during initial load
            <>
              {[...Array(2)].map((_, i) => (
                <AppointmentSkeleton key={i} />
              ))}
            </>
          ) : appointments.length === 0 ? (
            <NoDataFound />
          ) : (
            <>
              {appointments.map((appt) => (
                <div key={appt.id} className="relative mb-4">

                  <AppointmentCard
                    key={appt.id}
                    app_data={appt.org_data}
                    org_service_data={appt.org_service_data}
                    callBack={() => fetchAppointments(false, 1)}
                    service_img={appt?.org_service_data?.images}
                    user_profile_img={appt.userInfo.user_profile_img}
                    title={appt.serviceInfo[0]?.title}
                    name={appt.userInfo.name}
                    date={appt.date}
                    time={appt.time}
                    status={appt.status}
                    isRescheduled={appt.isRescheduled}
                    isRescheduledByMe={appt.isRescheduledByMe}
                    handleRescheduleClick={handleRescheduleClick}
                    isJoinButtonEnabled={isJoinButtonEnabled}
                    userInfo={appt.userInfo}
                    appointmentDateTime={appt.appointmentDateTime}
                    id={appt.id}
                    type={type}
                    isReceived={appt?.isReceived}
                    reason={appt?.reason}
                    user_id={appt?.userInfo?.user_id}
                    onAction={handleAppointmentAction}
                  />
                </div>
              ))}

              {hasMore && (
                <div className="flex items-center justify-center">
                  <button
                    className="mt-4 px-4 py-2 bg-black text-white rounded-lg"
                    onClick={handleViewMore}
                    disabled={loading}
                    style={{
                      opacity: loading ? 0.5 : 1,
                      cursor: loading ? "not-allowed" : "pointer",
                    }}
                  >
                    {loading ? "Loading..." : "Load More"}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Appointment;
