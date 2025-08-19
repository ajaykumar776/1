import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import cx from "classnames";
import crosssy from "assets/icons/crossSymbol.png";
import bgModal from "assets/images/bazaar/bgModal.svg";
import DownArrow from "assets/IconComponents/DownArrow";
import moment from "moment";
import bookConfirmed from "assets/images/Bookconfromed.svg";
import { createAppointment, rescheduleAppointment } from "services/bazaarApi";
import useModalScrollLock from "hooks/useModalScrollLock";
import { useToast } from "components/shared/ToastManager";
import { useNavigate } from "react-router-dom";
import "react-calendar/dist/Calendar.css";

const BookAppointment = ({
  isOpen,
  onClose,
  recipientId,
  serviceId = null,
  serviceDetails = null,
  Modaltype = "Book Appointment",
  coming_from = "connext",
  appoointment_data = null,
  recipientName = "",
  type,
}) => {
  const showToast = useToast();
  console.log(type, "type");
  console.log(coming_from, "coming_from");

  const [date, setDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState("");
  const [notes, setNotes] = useState(appoointment_data?.reason ?? "");
  const [dropdownOpen, setDropdownOpen] = useState(true);
  const [confirmModal, setConfirmModal] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useModalScrollLock(isOpen);

  const handleBookAppointment = async () => {
    setLoading(true);
    if (coming_from === "bazaar") {
      if (!serviceDetails) return setError("Please enter service details.");
    }
    if (!recipientId) return setError("Please select a recipient.");
    if (!selectedTime) return setError("Please select a time.");
    if (!date) return setError("Please select a date.");

    const formattedDate = moment(date).format("YYYY-MM-DD");
    const postParms = {
      recipient: recipientId,
      date: formattedDate,
      time: selectedTime,
      service_requirement:
        appoointment_data?.service_requirement || notes || "",
      isBazaar: coming_from === "bazaar",
      bazaar_service_id: serviceId ?? null,
      reason: Modaltype === "Reschedule Appointment" ? notes ?? "" : null,
    };

    let response = "";
    if (Modaltype === "Reschedule Appointment") {
      response = await rescheduleAppointment(appoointment_data?._id, postParms);
    } else {
      response = await createAppointment(postParms);
    }

    if (response?.status === false) {
      setError(response?.message);
      showToast(response?.message, "error");
      // onClose(false);
      setLoading(false);
    } else {
      setConfirmModal(true);
      setLoading(false);
    }
  };

  const generateTimeSlots = (start, end) => {
    const times = [];
    let current = moment().startOf("day").hours(start);
    const endTime = moment()
      .startOf("day")
      .hours(end + (end < start ? 24 : 0));
    while (current <= endTime) {
      times.push(current.format("HH:mm"));
      current = current.add(30, "minutes");
    }
    return times;
  };

  const timeSlots = generateTimeSlots(7, 23);

  return (
    <>
      {/* Booking Modal */}
      <div
        className={cx(
          "fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50",
          { hidden: confirmModal }
        )}
        onClick={() => onClose(false)}
      >
        <div
          className="w-full h-full overflow-y-scroll md:h-auto md:max-w-[850px] bg-[#FBFDFF] rounded md:rounded-[20px] shadow-lg md:m-3"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div
            className="bg-cover bg-no-repeat text-[14px] md:text-[20px] font-semibold text-white flex justify-between items-center gap-x-10 p-5"
            style={{ backgroundImage: `url(${bgModal})` }}
          >
            <span>
              {Modaltype === "Reschedule Appointment"
                ? "Reschedule Appointment"
                : "Book Appointment"}
            </span>
            <span
              onClick={() => onClose(false)}
              className="bg-[#FFFFFF1A] p-2 rounded-full cursor-pointer"
            >
              <img src={crosssy} alt="Close" className="w-4 h-4" />
            </span>
          </div>

          {/* Body */}
          <div className="grid md:grid-cols-2 gap-4 p-5 ">
            {/* Left Side: Service Details & Date */}
            <div className="">
              {coming_from === "connext" && (
                <>
                  <div className="!text-left font-semibold mb-2">
                    {appoointment_data?._id ? "Reason *" : "Notes"}
                  </div>
                  <textarea
                    placeholder={
                      appoointment_data?._id
                        ? "Enter Reason to Reschedule This Appointment"
                        : "Enter Notes for this Appointment"
                    }
                    className="border border-[#E0E0E0] p-2 w-full rounded-md outline-none resize-none text-wrap"
                    value={notes}
                    required={!!appoointment_data?._id}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </>
              )}
              {coming_from === "bazaar" && serviceDetails && (
                <>
                  <div className="text-left font-semibold">For service:</div>
                  <div className="flex items-center p-3 mt-5 border bg-[#FFFFFF] border-[#EBEBEB] rounded-lg">
                    <div className="w-[56px] h-[40px] mr-4">
                      {serviceDetails?.images ? (
                        <img
                          src={
                            serviceDetails.images?.[0] ||
                            "https://placehold.co/56x40"
                          }
                          alt={serviceDetails.title || "Service Logo"}
                          className="object-cover w-full h-full rounded-[4px]"
                          onError={(e) => {
                            e.target.src = "https://placehold.co/56x40";
                          }}
                        />
                      ) : (
                        <img
                          src="https://placehold.co/56x40"
                          alt={serviceDetails?.title || "Service Logo"}
                          className="object-cover w-full h-full rounded-[4px]"
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base font-semibold text-left">
                        {serviceDetails?.title}
                      </h3>
                    </div>
                  </div>
                </>
              )}

              <div className="text-left font-semibold mt-4 mb-4  ">
                Pick a date:
              </div>
              <div className="w-full">
                <div
                  className="border border-[#E0E0E0] p-2 rounded-md cursor-pointer"
                  onClick={() => setShowCalendar(!showCalendar)}
                >
                  {moment(date).format("YYYY-MM-DD")}
                </div>
                {/* {showCalendar && ( */}
                <div className="mx-auto flex justify-center items-center w-full m-1 h-[360px] ">
                  <Calendar
                    onChange={(newDate) => {
                      setDate(newDate);
                      setShowCalendar(false);
                    }}
                    value={date}
                    minDate={new Date()}
                    className="pro-calendar no-month-click"
                    view="month"
                    minDetail="month"
                    maxDetail="month"
                    prev2Label={null}
                    next2Label={null}
                    prevLabel="‹"
                    nextLabel="›"
                    navigationLabel={({ date }) => (
                      <span>
                        {date.toLocaleDateString("en-US", {
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                    )}
                  />
                </div>

                {/* )} */}
              </div>

              {/* <div className="mt-4 text-center font-semibold">
                Selected Date:{" "}
                <span className="text-blue-600">{moment(date).format("YYYY-MM-DD")}</span>
              </div> */}
            </div>
            <div className="border border-[#EBEBEB] w-full  rounded-lg shadow-lg px-5 pt-2">
              <div className="text-[16px] font-semibold text-left mb-4">
                What time works best for you?
              </div>

              {/* Time dropdown (label only) */}
              <div className="mb-2">
                <div
                  className="border border-[#D9D9D9] rounded-md h-[40px] flex items-center justify-between px-3 cursor-pointer"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <span className="text-[14px] text-[#1A1A1A]">
                    {selectedTime && moment(selectedTime, "HH:mm").isValid() 
                      ? moment(selectedTime, "HH:mm").format("h:mm a") 
                      : "Pick a Time"}
                    {/* {  moment(selectedTime, "HH:mm").format("h:mm a") || "Pick a Time"} */}
                  </span>
                  <DownArrow
                    className={cx("w-4 h-4 transition-transform", {
                      "rotate-180": dropdownOpen,
                    })}
                  />
                </div>
              </div>

              {/* Time dropdown menu */}
              {dropdownOpen && (
                <div className="mt-2 max-h-[400px] shadow overflow-y-auto">
                  {timeSlots.map((time, i) => (
                    <div
                      key={i}
                      className={cx(
                        "text-[14px] text-[#333] border m-2 rounded-lg px-4 py-2 hover:bg-[#F0F0F0] cursor-pointer",
                        {
                          "bg-[#F0F0F0]": selectedTime === time,
                        }
                      )}
                      onClick={() => setSelectedTime(time)}
                    >
                      {moment(time, "HH:mm").format("h:mm a")}
                    </div>
                  ))}
                </div>
              )}

              {/* Selected times in cards (Preview style) */}

              {/* Book Appointment Button */}
              <button
                onClick={handleBookAppointment}
                className="my-3 bg-black w-full text-white rounded-lg h-[44px] flex items-center justify-center gap-2 font-medium text-[14px] hover:bg-opacity-90"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14c0 1.103.897 2 2 2h14c1.103 0 2-.897 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14v10zM5 8V6h14l.002 2H5z" />
                </svg>
                {loading
                  ? "Processing..."
                  : Modaltype === "Reschedule Appointment"
                  ? "Reschedule Appointment"
                  : "Book Appointment"}
              </button>

              {/* Error message */}
              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={confirmModal}
        onClose={() => {setConfirmModal(false) ;onClose() }}
        date={date}
        time={selectedTime}
        serviceDetails={serviceDetails}
        coming_from={coming_from}
        appoinment_modal={onClose}
        recipientName={recipientName}
        type={type}
      />
    </>
  );
};

const ConfirmModal = ({
  isOpen,
  onClose,
  date,
  time,
  serviceDetails,
  coming_from,
  appoinment_modal,
  recipientName,
  type,
}) => {
  console.log(
    serviceDetails?.createdBy?.fname,
    "serviceDetails in confirm modal"
  );

   

  
  const showToast = useToast();
  const navigate = useNavigate();
  if (!isOpen) return null;
  const handleRedirectToDetails = () => {
    onClose();
    appoinment_modal();
    showToast("Appointment Booked Successfully", "success");
    if (coming_from === "connext") {
      navigate(`/connext#appointments`);
    } else {
      if (type == "buyer") {
        navigate(`/bazaar/buyer-appointment`);
      } else {
        navigate(`/seller/appointment`);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="w-full m-4 md:max-w-[650px] bg-[#FBFDFF] rounded-[20px] overflow-hidden shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="bg-cover bg-no-repeat text-[14px] md:text-[20px] font-semibold text-white flex justify-between items-center gap-x-10 p-3 md:p-5"
          style={{ backgroundImage: `url(${bgModal})` }}
        >
          <span>Booking Confirmed</span>
          <span
            onClick={onClose}
            className="bg-[#FFFFFF1A] p-2 rounded-full cursor-pointer"
          >
            <img src={crosssy} alt="Close" className="w-3 md:w-4 h-3 md:h-4" />
          </span>
        </div>

        <div className="py-10 space-y-4 text-center">
          <img
            src={bookConfirmed}
            alt="Booking Confirmed"
            className="object-contain mx-auto w-[150px] md:w-full h-[170px]"
          />
          <div className="text-[14px] font-semibold">
            You have successfully booked an appointment  {""}
            {recipientName ? `with ${recipientName}` : ""}
          </div>
          <div className="text-base font-bold">
            {moment(date).format("DD MMMM, YYYY")}
          </div>
          <div className="text-[14px] font-medium">
            {moment(time, "HH:mm").format("hh:mm a")}
          </div>
          <div
            className="bg-black text-white rounded-lg p-2 max-w-[258px] mx-auto text-[14px] md:text-base cursor-pointer"
            onClick={() => handleRedirectToDetails()}
          >
            View details
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
