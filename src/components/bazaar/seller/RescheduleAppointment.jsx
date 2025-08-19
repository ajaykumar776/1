import React from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import bgModal from "assets/images/bazaar/bgModal.svg";
import crosssy from "assets/icons/crossSymbol.png";
// import DownArrow from "assets/icons/DownArrow"; // assuming this is a component or SVG import
import moment from "moment";
import DownArrow from "assets/IconComponents/DownArrow";

const RescheduleAppointment = ({setIsModalOpen,isModalOpen,type='Scheduled',data}) => {
  const timeSlots = [
    "07:00", "07:30", "08:00", "08:30", "09:00", "09:30",
    "10:00", "10:30", "11:00", "11:30", "12:00", "12:30",
    "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
    "16:00", "16:30", "17:00", "17:30", "18:00", "18:30",
    "19:00", "19:30", "20:00", "20:30", "21:00", "21:30",
    "22:00", "22:30", "23:00",
  ];

  

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="w-full md:max-w-[850px] bg-[#FBFDFF] md:rounded-[20px] shadow-lg md:m-3">
        {/* Header */}
        <div
          className="bg-cover bg-no-repeat text-[14px] md:text-[20px] font-semibold text-white flex justify-between items-center gap-x-10 p-5"
          style={{ backgroundImage: `url(${bgModal})` }}
        >
          <span>{type=='Scheduled' ? "Reschedule Appointment" : "Book Appointment"}</span>
          <span className="bg-[#FFFFFF1A] p-2 rounded-full cursor-pointer" onClick={() => setIsModalOpen(false)} >
            <img src={crosssy} alt="Close" className="w-4 h-4" />
          </span>
        </div>

        {/* Body */}
        <div className="grid md:grid-cols-2 gap-4 p-5">
          {/* Left: Service + Date */}
          <div>
            <div className="text-left font-semibold">For service:</div>
            <div className="flex items-center p-3 mt-5 border bg-[#FFFFFF] border-[#EBEBEB] rounded-lg">
              <div className="w-[56px] h-[40px] mr-4">
                <img
                  src="https://placehold.co/56x40"
                  alt="Service Logo"
                  className="object-cover w-full h-full rounded-[4px]"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-left">Service Title</h3>
              </div>
            </div>

            <div className="text-left font-semibold mt-8 mb-4">Pick a date:</div>
            <div className="border border-[#E0E0E0] p-2 rounded-md cursor-pointer">
              2025-04-07
            </div>

            <Calendar
              value={new Date()}
              className="border border-[#ededed] rounded-lg shadow-md mt-2"
              minDate={new Date()}
            />
          </div>

          {/* Right: Time picker */}
          <div className="flex items-start justify-center">
            <div className="border border-[#EBEBEB] w-full rounded-lg shadow-lg px-5 pt-2">
              <div className="text-[16px] font-semibold text-left mb-4">
                What time works best for you?
              </div>

              <div className="mb-2">
                <div className="border border-[#D9D9D9] rounded-md h-[40px] flex items-center justify-between px-3 cursor-pointer">
                  <span className="text-[14px] text-[#1A1A1A]">Pick a Time</span>
                  <DownArrow className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-2 max-h-[350px] overflow-y-auto">
                {timeSlots.map((time, i) => (
                  <div
                    key={i}
                    className="text-[14px] text-[#333] border m-2 rounded-lg px-4 py-2 hover:bg-[#F0F0F0] cursor-pointer"
                  >
                    {moment(time, "HH:mm").format("hh:mm A")}
                  </div>
                ))}
              </div>

              <button className="my-3 bg-black w-full text-white rounded-lg h-[44px] flex items-center justify-center gap-2 font-medium text-[14px] hover:bg-opacity-90">
                <svg
                  className="w-4 h-4 fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14c0 1.103.897 2 2 2h14c1.103 0 2-.897 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14v10zM5 8V6h14l.002 2H5z" />
                </svg>
                {type=='Scheduled' ? "Reschedule Appointment" : "Book Appointment"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RescheduleAppointment;
