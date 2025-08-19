import {
  clenderIcon,
  downloadIcon,
  loactionICon,
  profileIcon,
} from "assets/IconComponents/EventIcons";
import React, { useEffect, useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import html2pdf from "html2pdf.js";
import { guestTicketApi } from "services/offlineEventApi";
import { useParams } from "react-router-dom";
import { socket } from "utils/sockets/socket";
import moment from "moment";
import successImg from "assets/icons/event/successImg.svg";
import onShow from "assets/icons/event/onshow.svg";
import ProficonImg from "assets/icons/ProficonImg.png";

const GuestTicket = () => {
  const { id } = useParams();
  const printRef = useRef();
  const [guestTicket, setGuestTicket] = useState(null);
  const [isPrinting, setIsPrinting] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchGuestApi = async () => {
    try {
      const response = await guestTicketApi(id);
      const ticketData = response?.response?.ticket;
      // console.log("Guest Ticket Data:", ticketData);

      if (ticketData?.transferTicket) {
        setGuestTicket(ticketData);
      } else {
        setShowErrorModal(true);
      }
    } catch (error) {
      console.error("Failed to fetch guest ticket:", error);
      setShowErrorModal(true); // Show modal on error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchGuestApi();
    }
  }, [id]);

  useEffect(() => {
    socket.on("ticketStatusUpdate", fetchGuestApi);
    return () => {
      socket.off("ticketStatusUpdate", fetchGuestApi);
    };
  }, []);

  const handleDownloadPdf = async () => {
    setIsPrinting(true);
    await new Promise((r) => setTimeout(r, 1500));
    const options = {
      margin: 0.3,
      filename: `ticket_${guestTicket.transaction_id || "download"}.pdf`,
      image: { type: "jpeg", quality: 1 },
      html2canvas: {
        scale: 1.5,
        useCORS: true,
        logging: false,
        dpi: 300,
        letterRendering: true,
        windowWidth: 800,
      },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };

    await html2pdf().set(options).from(printRef.current).save();
    setIsPrinting(false);
  };

  // console.log("Guest Ticket Data:", guestTicket);


  const infoItems = [
    {
      label: "Name",
      value: guestTicket?.transferTicket?.guest_user?.fname,
      extra: "MBA", // only for name field in your original code
    },
    {
      label: "Email",
      value: guestTicket?.transferTicket?.guest_user?.email,
    },
    {
      label: "Phone",
      value: guestTicket?.transferTicket?.guest_user?.phone,
    },
  ];

  return (
    <>
      {isPrinting && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white bg-opacity-90">
          <div className="text-lg font-semibold">
            Generating PDF, please wait...
          </div>
        </div>
      )}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        {loading && <p>Loading ticket...</p>}
        {showErrorModal && (
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4"> Ticket not found.</h2>
            <p>
              Please contact the event organizer if you believe this is an
              error.
            </p>
          </div>
        )}
        {guestTicket && !loading && (
          <div
            ref={printRef}
            className={` h-full md:h-auto bg-[#000000] p-3 md:rounded-2xl ${
              isPrinting
                ? "h-full w-full flex justify-center items-center border rounded-lg py-10"
                : "w-full md:w-[402px]  overflow-y-scroll md:max-h-[90vh]"
            }`}
          >
            <div className="rounded-2xl overflow-hidden">
              <div className="border border-[#EBEBEB] bg-white p-2 rounded-lg my-4 flex items-center gap-x-3">
                <span> {profileIcon}</span>
                <span
                  className={`text-[#171A21] text-sm font-medium text-left ${
                    isPrinting ? "-mt-5" : ""
                  }`}
                >
                  You are viewing a Guest Ticket shared by
                  <span className="font-bold ml-2">
                    {guestTicket?.name || "Qlone"}
                  </span>
                  .
                </span>
              </div>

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
                    Proficorn 2025
                  </div>
                  <div className="circle-cut -left-4  bg-[#000000] -bottom-8 -translate-x-1/2  " />
                  {/* Right Circle Cut */}
                  <div className="circle-cut -right-4 bg-[#000000]  -bottom-8 translate-x-1/2  " />
                </div>

                {/* QR Section */}

                <div className="py-7">
                  <div className="text-[12px] text-[#737786] w-[60%] mx-auto text-center ">
                    Scan this QR Code at the registration counter to enter the
                    event
                  </div>

                  <div className="w-full flex justify-center items-center gap-2 relative">
                    {guestTicket?.status === "checkedin" && (
                      <img
                        src={successImg}
                        alt="successImg"
                        className="absolute bottom-2 right-4 z-10  "
                      />
                    )}
                    {guestTicket?.status === "no show" && (
                      <img
                        src={onShow}
                        alt="onShow"
                        className="absolute bottom-2 right-4 z-10 "
                      />
                    )}

                    <div>
                      <div
                        className={`w-[200px] h-[200px]  pb-2 my-2 ${
                          guestTicket?.status === "registered" ? "rainbow" : ""
                        }`}
                      >
                        <div className="bg-[#fff] h-full w-full rounded-[4px] flex justify-center items-center">
                          <div
                            style={
                              guestTicket?.status === "no show" ||
                              guestTicket?.status === "checkedin" 
                                ? { filter: "blur(4px)" }
                                : {}
                            }
                          >
                            <QRCodeCanvas
                              value={guestTicket?.qr_code_info}
                              size={180}
                            />
                          </div>
                        </div>
                      </div>

                      <span className="text-[10px] text-[#A2A8BD] py-4">
                        Transaction ID:{" "}
                        {guestTicket?.transaction_id?.slice(0, 10)}...
                        {guestTicket?.transaction_id?.slice(-10)}
                      </span>
                    </div>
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
                        {extra && <span>{extra}</span>}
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
                    {guestTicket?.status === "noshow" ? (
                      <div>
                        <span className="inline-flex justify-center items-center bg-[#EB4143] h-[33px] rounded-md p-2 text-[#FFFFFF] text-[12px]">
                          Ticket Expired
                        </span>
                      </div>
                    ) : (
                      <div>
                      
                  <span
                    className={`inline-flex justify-center items-center h-[33px] rounded-md p-2 text-[#F6F7F9] text-[12px] bg-[#094ED2] `}
                  >
                  
                  Guest Ticket
                  </span>
                
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default GuestTicket;

const SuccessMessage = () => {
  return (
    <div className="flex bg-[#5EC064] rounded-lg  items-center h-[40px] md:h-[48px] pl-3 gap-2 mx-1 ">
      <div className="w-8 h-8 flex justify-center items-center bg-[#FFFFFF33] rounded-full ">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2.25C10.0716 2.25 8.18657 2.82183 6.58319 3.89317C4.97982 4.96451 3.73013 6.48726 2.99218 8.26884C2.25422 10.0504 2.06114 12.0108 2.43735 13.9021C2.81355 15.7934 3.74215 17.5307 5.10571 18.8943C6.46928 20.2579 8.20656 21.1865 10.0979 21.5627C11.9892 21.9389 13.9496 21.7458 15.7312 21.0078C17.5127 20.2699 19.0355 19.0202 20.1068 17.4168C21.1782 15.8134 21.75 13.9284 21.75 12C21.7473 9.41498 20.7192 6.93661 18.8913 5.10872C17.0634 3.28084 14.585 2.25273 12 2.25ZM16.2806 10.2806L11.0306 15.5306C10.961 15.6004 10.8783 15.6557 10.7872 15.6934C10.6962 15.7312 10.5986 15.7506 10.5 15.7506C10.4014 15.7506 10.3038 15.7312 10.2128 15.6934C10.1218 15.6557 10.039 15.6004 9.96938 15.5306L7.71938 13.2806C7.57865 13.1399 7.49959 12.949 7.49959 12.75C7.49959 12.551 7.57865 12.3601 7.71938 12.2194C7.86011 12.0786 8.05098 11.9996 8.25 11.9996C8.44903 11.9996 8.6399 12.0786 8.78063 12.2194L10.5 13.9397L15.2194 9.21937C15.2891 9.14969 15.3718 9.09442 15.4628 9.0567C15.5539 9.01899 15.6515 8.99958 15.75 8.99958C15.8486 8.99958 15.9461 9.01899 16.0372 9.0567C16.1282 9.09442 16.2109 9.14969 16.2806 9.21937C16.3503 9.28906 16.4056 9.37178 16.4433 9.46283C16.481 9.55387 16.5004 9.65145 16.5004 9.75C16.5004 9.84855 16.481 9.94613 16.4433 10.0372C16.4056 10.1282 16.3503 10.2109 16.2806 10.2806Z"
            fill="white"
          />
        </svg>
      </div>

      <span className="text-[#FFFFFF] text-sm font-medium">
        You are successfully checked-in!
      </span>
    </div>
  );
};

export const DateWithCalendarset = ({ start, end, changeui = false }) => {
  const startDate = new Date(start);
  const endDate = new Date(end);

  const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;

  const monthYear = startDate.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const dayNumbers = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(startDate);
    d.setDate(startDate.getDate() + i);
    dayNumbers.push(d.getDate());
  }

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

  return (
    <div>
      <span className="flex items-center gap-3">
        <div className="flex flex-col">
          {formattedDays} ({days} {days > 1 ? "days" : "day"})
          <span className="text-[#737786] text-[12px]">9:30 am to 6:30 pm</span>
        </div>
      </span>
    </div>
  );
};
