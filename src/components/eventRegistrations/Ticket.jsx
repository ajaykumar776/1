import { arrowSlider } from "assets/IconComponents/EventIcons";
import React from "react";
import { QRCodeCanvas } from "qrcode.react";
import moment from "moment";
import successImg from "assets/icons/event/successImg.svg";
import onShow from "assets/icons/event/onshow.svg";
import ProficonImg from "assets/icons/ProficonImg.png";
import cx from "classnames";


const Ticket = ({ tickets, currentIndex, setCurrentIndex, transferTicket,events }) => {
  if (!tickets || tickets?.length === 0) {
    return <p>No tickets available</p>;
  }
  const isSingle = tickets?.length === 1;

  const prevTicket = () => {
    setCurrentIndex((prev) => (prev === 0 ? tickets?.length - 1 : prev - 1));
  };

  const nextTicket = () => {
    setCurrentIndex((prev) => (prev === tickets?.length - 1 ? 0 : prev + 1));
  };

  const ticket = isSingle ? tickets[0] : tickets[currentIndex];

  const infoItems = [
    {
      label: "Name",
      value: ticket.full_name,
      extra:  ticket?.current_program_name, // only for name field in your original code
    },
    {
      label: "Email",
      value: ticket.email,
    },
    {
      label: "Phone",
      value: ticket.phone,
    },
  ];

  return (
    <div className="max-w-sm mx-auto overflow-hidden rounded-2xl">
      <div className="bg-white relative z-10 shadow-[0px_4px_8px_0px_#7D7C7C3D] rounded-2xl border border-[#EBEBEB]">
        <div className="pt-4 relative ">
          <div className=" flex justify-center items-center ">
            <img
              src={ProficonImg}
              alt="ProficonImg"
              className="object-cover w-full h-full mx-3"
            />
          </div>
          <div className="border-b-2 border-dashed text-[20px] text-[#171A21] text-left py-2 ml-6">
           {events?.[0]?.title}
          </div>
          <div className="circle-cut -left-4  bg-[#000000] -bottom-8 -translate-x-1/2  " />
          {/* Right Circle Cut */}
          <div className="circle-cut -right-4 bg-[#000000]  -bottom-8 translate-x-1/2  " />
        </div>

        {/* QR Section */}

        <div className="py-7">
          <div className="text-[12px] text-[#737786] w-[60%] mx-auto text-center ">
            Scan this QR Code at the registration counter to enter the event
          </div>

          <div className="w-full flex justify-center items-center gap-2 relative">
            {ticket?.status === "checkedin" &&  !(transferTicket?.transfer_status &&
                        ["pending", "accepted"].includes(
                          transferTicket.transfer_status
                        )) && (
              <img
                src={successImg}
                alt="successImg"
                className="absolute bottom-2 right-4 z-10  "
              />
            )}
            {ticket?.status === "no show" && !(transferTicket?.transfer_status &&
                        ["pending", "accepted"].includes(
                          transferTicket.transfer_status
                        )) && (
              <img
                src={onShow}
                alt="onShow"
                className="absolute bottom-2 right-4 z-10 "
              />
            )}

            {!isSingle && (
              <button
                onClick={prevTicket}
                className="bg-[#F6F7F9] w-10 h-10 flex justify-center items-center rounded-full z-20"
                aria-label="Previous Ticket"
              >
                {arrowSlider}
              </button>
            )}

            <div>
              <div
                className={`w-[200px] h-[200px]  pb-2 my-2 ${
                  ticket?.status === "registered" ? "rainbow" : ""
                }`}
              >
                <div className="bg-[#fff] h-full w-full rounded-[4px] flex justify-center items-center">
                  <div
                    style={
                      ticket?.status === "no show" ||
                      ticket?.status === "checkedin" ||
                      (transferTicket?.transfer_status &&
                        ["pending", "accepted"].includes(
                          transferTicket.transfer_status
                        ))
                        ? { filter: "blur(4px)" }
                        : {}
                    }
                  >
                    <QRCodeCanvas value={ticket?.qr_code_info} size={180} />
                  </div>
                </div>
              </div>

              <span className="text-[10px] text-[#A2A8BD] py-4">
                Transaction ID: {ticket?.transaction_id?.slice(0, 10)}...
                {ticket?.transaction_id?.slice(-10)}
              </span>
            </div>
            {!isSingle && (
              <button
                onClick={nextTicket}
                className="bg-[#F6F7F9] w-10 h-10 z-20 flex justify-center items-center rounded-full rotate-180"
                aria-label="Next Ticket"
              >
                {arrowSlider}
              </button>
            )}
          </div>
        </div>

        {/* Info Section with Circles */}
        <div className="relative rounded-b-2xl w-full flex justify-center border-t-2 border-dashed items-center pt-8  bg-white">
          {/* Left Circle Cut */}
          <div className="circle-cut -left-4  bg-[#000000] top-0 -translate-x-1/2  " />
          {/* Right Circle Cut */}
          <div className="circle-cut -right-4 bg-[#000000]  top-0 translate-x-1/2  " />

          <div className="text-[#171A21] text-sm space-y-2  font-medium h-full w-full px-3 pt-3 text-left">
            {infoItems.map(({ label, value, extra }, idx) => (
              <div
                key={idx}
                className="flex justify-between items-center border-b pb-3 -mx-4 px-4"
              >
                <div>
                  <h4 className="text-[#737786] text-sm">{label}</h4>
                  <h2 className="text-[#171A21] text-sm font-medium">
                    {value}
                  </h2>
                </div>
                {extra && <span>{getProgramBadge(extra)}</span>}
              </div>
            ))}

            {/* <p>
              {ticket?.status === "checkedin" && !transferTicket && (
                <span className="text-[#A2A8BD] text-[12px]">
                  Checked in at:{" "}
                  {moment(ticket?.checkedin_at).format("h:mm a, D MMM YYYY")}
                </span>
              )}
            </p> */}
          </div>

          <div className="w-full absolute -top-4 space-x-2 flex justify-center items-center">
            {ticket?.status === "noshow" ? (
              <div>
                <span className="inline-flex justify-center items-center bg-[#EB4143] h-[33px] rounded-md p-2 text-[#FFFFFF] text-[12px]">
                  Ticket Expired
                </span>
              </div>
            ) : (
              <div>
                {!isSingle && (
                  <span className="inline-flex justify-center items-center bg-[#F8F8FA] h-[33px] rounded-md p-2 text-[#595C68] text-[12px] mr-2">
                    Ticket {currentIndex + 1} of {tickets?.length}
                  </span>
                )}

                {transferTicket?.transfer_status && (
                  <span
                    className={`inline-flex justify-center items-center h-[33px] rounded-md p-2 text-white text-[12px] ${
                      transferTicket?.transfer_status === "accepted"
                        ? "bg-[#094ED2]"
                        : transferTicket?.transfer_status === "rejected"
                        ? "bg-[#FF544B]"
                        : "bg-[#F79009]"
                    }`}
                  >
                    {transferTicket?.transfer_status === "accepted"
                      ? "Ticket Transferred"
                      : transferTicket?.transfer_status === "rejected"
                      ? "Transfer Declined"
                      : "Pending Approval"}
                  </span>
                )}
              </div>
            )}

            {
              ticket?.status === "checkedin" && !(transferTicket?.transfer_status &&
                        ["pending", "accepted"].includes(
                          transferTicket.transfer_status
                        )) && (
                <span className="bg-[#12B76A] text-[12px] rounded-lg text-white px-2 py-4 h-[25px] inline-flex  justify-center items-center">
                   Checked-In
                </span>
              )
            }
          </div>
        </div>


      </div>
    </div>
  );
};

export default Ticket;



export const getProgramBadge = (programName = "N/A") => {
  const classMap = {
    GAP: "!text-[#0011FF] bg-[#E9EAFF]",
    MBA: "!text-[#C37D17] bg-[#FFE9C8]",
    PACE: "!text-[#027A48] bg-[#ECFDF3]",
    BSW: "!text-[#EA6900] bg-[#FFEFE2]",
  };

  return (
    <span
      className={cx(
        "py-1 px-4 rounded-2xl w-[57px] text-center",
        classMap[programName]
      )}
    >
      {programName || "N/A"}
    </span>
  );
};