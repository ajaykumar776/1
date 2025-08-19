import React, { useState } from "react";
import clockIcon from "assets/icons/clockIcon.svg";

import { useNavigate } from "react-router-dom";
import { formatRelativeTime } from "utils/helper";
import bgModal from "assets/images/bazaar/bgModal.svg";
import crosssy from "assets/icons/crossSymbol.png";
import BookAppointment from "../seller/BookAppointment";
import emptyimg from "assets/images/bazaar/emptyImg.svg";

const AppointmentCard = ({
  key,
  app_data,
  org_service_data,
  callBack,
  title,
  service_img,
  user_profile_img,
  name,
  date,
  time,
  status,
  isRescheduled,
  id,
  isRescheduledByMe,
  handleRescheduleClick,
  isJoinButtonEnabled,
  userInfo,
  appointmentDateTime,
  type,
  isReceived,
  reason,
  onAction,
  user_id,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAccepting, setIsAccepting] = useState(false);
  const [isDeclining, setIsDeclining] = useState(false);
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  const navigate = useNavigate();
  const [rescheduleData, setRescheduleData] = useState({
    date: "",
    time: "",
    reason: "",
  });

  const handleModalSubmit = () => {
    if (rescheduleData.date && rescheduleData.time && rescheduleData.reason) {
      handleRescheduleClick(id, rescheduleData);
      setIsModalOpen(false);
    } else {
      alert("Please fill all fields before submitting.");
    }
  };

  const handleReschedule = () => {
    setRescheduleData({ date: date, time: time, reason: reason });
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setRescheduleData({ date: "", time: "", reason: "" });
  };

  const handleAcceptClick = () => {
    setIsAccepting(true); // Disable button
    onAction(id, "accept"); // Call parent
  };
  const handleWithdrawClick = () => {
    setIsWithdrawing(true); // Disable button
    onAction(id, "withdraw"); // Call parent
  };

  const isJoinActive = isJoinButtonEnabled(appointmentDateTime);
  const isActionDisabled = isRescheduledByMe;

  const renderUpcomingButtons = (
    isJoinActive,
    isActionDisabled,
    userInfo,
    setIsModalOpen
  ) => (
    <div className="flex gap-3 mt-2">
      <button
        className={`rounded-md w-full md:w-auto min-w-[120px] h-[38px] text-center font-medium text-sm ${
          isJoinActive
            ? "bg-black text-white"
            : "bg-gray-200 text-gray-500 cursor-not-allowed"
        }`}
        disabled={!isJoinActive}
        onClick={() =>
          isJoinActive && window.open(userInfo.meeting_link, "_blank")
        }
      >
        Join
      </button>

      <button
        className="rounded-md w-full md:w-auto  min-w-[120px] h-[38px] border-[#141414] border text-center font-medium text-sm border-black text-black"
        onClick={handleReschedule}
      >
        Reschedule
      </button>
    </div>
  );

  const renderRequestButtons = (
    isReceived,
    isAccepting,
    handleAcceptClick,
    setIsModalOpen,
    handleWithdrawClick,
    isWithdrawing
  ) => (
    <div className="flex gap-3 mt-4">
      {isReceived ? (
        <>
          <button
            className={` bg-[#141414] rounded-md  min-w-[120px] text-white h-[38px] text-center font-medium text-sm ${
              isAccepting ? "opacity-50 cursor-not-allowed" : ""
            }`}
            onClick={handleAcceptClick}
            disabled={isAccepting}
          >
            {isAccepting ? "Accepting..." : "Accept"}
          </button>

          <button
            className="border border-black text-black  rounded-md  min-w-[120px] h-[38px] text-center font-medium  text-sm "
            onClick={() => handleReschedule()}
          >
            Reschedule
          </button>
        </>
      ) : (
        <button
          className="bg-black text-white rounded-md px-4 py-1 font-medium text-sm"
          onClick={handleWithdrawClick}
          disabled={isWithdrawing}
        >
          Withdraw
        </button>
      )}
    </div>
  );

  const getStatusBadge = (status) => {
    const badgeStyles = {
      completed: "bg-green-100 text-green-700",
      expired: "bg-red-100 text-red-700",
      upcoming: "bg-[#FFF6E8] text-[#FF6F00]",
      default: "bg-gray-100 text-gray-700",
      rescheduled: "bg-[#F0F3FF] text-blue-[#2C5BFF]",
    };
    return (
      <div
        className={`block w-full rounded-md px-4 py-1 text-[10px] text-left font-medium min-w-[100px] md:text-center uppercase ${
          badgeStyles[status] || badgeStyles.default
        }`}
      >
        {status}
      </div>
    );
  };

  

    const validBanner = service_img?.find((img) => img);

  return (
    <>
      <div className="border border-[#E0E0E0] rounded-xl overflow-hidden p-0 md:p-3 mt-4">
        {status == "requests" && isRescheduled && (
          <div
            className={` w-full rounded-md px-4 py-1 text-[10px] text-left font-medium min-w-[100px] bg-[#F0F3FF] inline text-[#2C5BFF] uppercase `}
          >
            RESCHEDULED
          </div>
        )}
        <div className="md:flex justify-between items-start mt-1 ">
          <div className=" block md:hidden">
            {status === "requests"
              ? renderRequestButtons(
                  isReceived,
                  isAccepting,
                  handleAcceptClick,
                  setIsModalOpen,
                  handleWithdrawClick,
                  isWithdrawing
                )
              : getStatusBadge(status)}
          </div>

          <div className="flex w-full justify-between items-start gap-5 p-3 md:p-0">
            <div
              className="flex gap-4 justify-center items-center "
             
            >
              <div
               onClick={() => {
                if (type === 'buyer') {
                  navigate(`/bazaar/service-details/${org_service_data?._id}` , { state: { title } });
                }
              }} className="w-[180px] h-[105px] bg-gray-200 cursor-pointer rounded-md border overflow-hidden">
                {validBanner ? (
                  <img
                    src={validBanner}
                    alt="service"
                    className="object-cover w-full h-full "
                    onError={(e) => {
                      e.target.src = emptyimg;
                    }}
                  />
                ) : (
                  <img
                    src={emptyimg}
                    alt="emptyimg"
                    className="object-cover h-full w-full"
                  />
                )}
              </div>

              <div className="space-y-2">
                <h2 className="font-medium text-sm sm:text-base">{title}</h2>
                <div className="flex items-center gap-2 text-gray-500 text-sm flex-wrap  ">
                  <div
                  onClick={() => navigate(`/connext-profile/${user_id}`)}
                   className="w-6 h-6 rounded-full overflow-hidden flex justify-center items-center bg-[#FFC938] cursor-pointer">
                    {user_profile_img ? (
                      <img
                        src={user_profile_img}
                        alt="user"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-medium text-white">
                        {name?.[0]?.toUpperCase() || "U"}
                      </span>
                    )}
                  </div>

                  <span
                    className="cursor-pointer hover:underline"
                    onClick={() => navigate(`/connext-profile/${user_id}`)}
                  >
                    {name}
                  </span>
                  <img src={clockIcon} alt="clock" className="w-4 h-4 mx-2" />
                  <span className="border-r pr-3">
                    {formatRelativeTime(appointmentDateTime)}
                  </span>
                </div>
                <div className="hidden md:block">
                  {status === "upcoming" &&
                    renderUpcomingButtons(
                      isJoinActive,
                      isActionDisabled,
                      userInfo,
                      setIsModalOpen
                    )}

                  {status !== "upcoming" && status !== "requests" && (
                    <button
                      onClick={() =>
                        navigate(`/chat?type=direct&userId=${user_id}`)
                      }
                      className="text-white inline-block rounded-md min-w-[120px] h-[38px] text-center font-medium text-sm bg-[#141414]"
                    >
                      {"Message"}
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="hidden md:flex flex-col gap-2 items-end">
              {status === "requests" ? (
                renderRequestButtons(
                  isReceived,
                  isAccepting,
                  handleAcceptClick,
                  setIsModalOpen,
                  handleWithdrawClick,
                  isWithdrawing
                )
              ) : status === "upcoming" && isRescheduled ? (
                <div
                  className={` w-full rounded-md px-4 py-1 text-sm text-left font-medium min-w-[100px] bg-[#F0F3FF] inline text-[#2C5BFF] `}
                >
                  RESCHEDULED
                </div>
              ) : (
                getStatusBadge(status)
              )}
            </div>
          </div>
          <div className="block md:hidden m-2">
            {status === "upcoming" &&
              renderUpcomingButtons(
                isJoinActive,
                isActionDisabled,
                userInfo,
                setIsModalOpen
              )}

            {status !== "upcoming" && status !== "requests" && (
              <button
                onClick={() => navigate(`/chat?type=direct&userId=${user_id}`)}
                className="text-white inline-block rounded-md w-full min-w-[120px] h-[38px] text-center font-medium text-sm bg-[#141414]"
              >
                {type !== "seller" ? "Message Seller" : "Message Buyer"}
              </button>
            )}
          </div>
        </div>
      </div>

      {isModalOpen && (
        <>
          <BookAppointment
            recipientId={app_data.user?.id}
            recipientName={app_data.user?.fname + " " + app_data.user?.lname}
            Modaltype={"Reschedule Appointment"}
            onClose={() => {
              setIsModalOpen(false);
              // TODO: refetch the appointments
              callBack();
            }}
            serviceDetails={org_service_data}
            isOpen={isModalOpen}
            coming_from="bazaar"
            appoointment_data={app_data}
            type={type}
          />
        </>
      )}
    </>
  );
};

export default AppointmentCard;
