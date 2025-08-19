import { closeIcon, TransferIcon } from "assets/IconComponents/EventIcons";
import { useToast } from "components/shared/ToastManager";
import useModalScrollLock from "hooks/useModalScrollLock";
import React, { useEffect, useRef, useState } from "react";
import Ticket from "./Ticket";
import AddGuest, { AddGuestDetails } from "./AddGuest";
import { useSelector } from "react-redux";
import html2pdf from "html2pdf.js";
import DownloadTicket from "./DownloadTicket";
import ArrowRight from "assets/IconComponents/ArrowRight";
import transferTicket from "../../assets/icons/event/tranferSet.svg";
import { updateTicketViewed } from "services/offlineEventApi";

const ViewTicket = ({ closeModal, eventId }) => {
  const { events } = useSelector((state) => state.events);

  const filterEvent = events?.data?.filter((event) => event._id === eventId);

  const viewTicketData = filterEvent?.[0]?.tickets || [];

  useModalScrollLock(viewTicketData);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [addGuest, setAddGuest] = useState(false);
  const [addGuestdetails, setAddGuestDetails] = useState(null);
  const [isPrinting, setIsPrinting] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);

  const tickets = Array.isArray(viewTicketData) ? viewTicketData : [];
  const currentTicket = tickets[currentIndex];


  const veiweventId = currentTicket?._id;


  useEffect(() => {
    if (veiweventId) {
      const payload = {
        ticketId: veiweventId,
      };
      try {
        const response = updateTicketViewed(payload);
      } catch (error) {
        console.error("Error updating event viewed:", error);
      }
    }
  }, [veiweventId]);
  // Guard for no tickets
  if (!viewTicketData || tickets?.length === 0) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white p-6 rounded-lg">
          <button onClick={closeModal} className="absolute top-2 right-2">
            {closeIcon}
          </button>
          <div className="text-center text-[#6F6F6F] text-sm py-10">
            No tickets found for this event.
          </div>
        </div>
      </div>
    );
  }

  // const handleDownloadPdf = async () => {
  //   setIsPrinting(true);
  //   // small timeout to reflow CSS and show loading
  //   await new Promise((r) => setTimeout(r, 150));

  //   const options = {
  //     margin: 0.3,
  //     filename: `ticket_${currentIndex.transaction_id || "download"}.pdf`,
  //     image: { type: "jpeg", quality: 1 },
  //     html2canvas: {
  //       scale: 1.5,
  //       useCORS: true,
  //       logging: false,
  //       dpi: 300,
  //       letterRendering: true,
  //       windowWidth: 800,
  //     },
  //     jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  //   };
  //   await html2pdf().set(options).from(printRef.current).save();
  //   setIsPrinting(false);
  //   showToast("Your ticket was downloaded successfully.", "success");
  // };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 ">
        <div className="w-full flex justify-center items-center overflow-y-scroll  py-10  flex-col rounded-xl">
          <div
            className={` pb-5 px-2 sm:px-3 w-full   md:w-[406px] h-auto bg-[#000000]  md:rounded-2xl overflow-y-scroll md:max-h-[95vh] scrollbar-hide ${
              addGuest || addGuestdetails || isPrinting || showTransferModal
                ? "hidden"
                : "block"
            }`}
          >
            <div className="flex justify-between items-center my-2 sticky top-0 z-40 bg-[#000000]   mt-3  py-2 px-3">
              <h2
                className="text-[20px] cursor-pointer rotate-180 "
                onClick={closeModal}
              >
                <ArrowRight color="white" />
              </h2>
              <h2 className="font-semibold text-[20px] text-white">
                {" "}
                My Ticket
              </h2>

              <div className="text-white flex">
                {currentTicket?.status === "registered" &&
                  !currentTicket?.transferTicket && (
                    <div
                      className="flex flex-col space-y-1  p-0.5 cursor-pointer"
                      onClick={() => setShowTransferModal(true)}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7.5 12C8.32844 12 9 12.6719 9 13.5C9 14.3281 8.32844 15 7.5 15C6.67156 15 6 14.3281 6 13.5C6 12.6719 6.67156 12 7.5 12ZM7.5 7C8.32844 7 9 7.67188 9 8.5C9 9.32812 8.32844 10 7.5 10C6.67156 10 6 9.32812 6 8.5C6 7.67188 6.67156 7 7.5 7ZM7.5 5C6.67156 5 6 4.32812 6 3.5C6 2.67156 6.67156 2 7.5 2C8.32844 2 9 2.67156 9 3.5C9 4.32812 8.32844 5 7.5 5Z"
                          fill="white"
                        />
                      </svg>
                    </div>
                  )}
              </div>
            </div>

            <div className=" my-2  max-w-[406px] mx-auto">
              {currentTicket?.transfer_ticket_status === "checkedin" && (
                <SuccessMessage />
              )}
              {currentTicket?.transfer_ticket_status === "no show" && (
                <Noshow />
              )}

              {currentTicket?.transferTicket && (
                <TransferredSuccess
                  transfer_ticket_status={
                    currentTicket?.transferTicket?.transfer_status
                  }
                  setAddGuestDetails={setAddGuestDetails}
                  addGuestdetails={addGuestdetails}
                  detailsTicket={currentTicket}
                />
              )}
            </div>
            <Ticket
              tickets={tickets}
              currentIndex={currentIndex}
              setCurrentIndex={setCurrentIndex}
              transferTicket={currentTicket?.transferTicket}
              events={filterEvent}
            />
          </div>
        </div>
        {addGuest && (
          <AddGuest
            ticket={currentTicket}
            addGuest={addGuest}
            setAddGuest={setAddGuest}
            setShowTransferModal={setShowTransferModal}
          />
        )}
        {addGuestdetails && (
          <AddGuestDetails
            addGuestdetails={addGuestdetails}
            setAddGuestDetails={setAddGuestDetails}
          />
        )}
        {showTransferModal && (
          <TranferModal
            addGuest={addGuest}
            showTransferModal={showTransferModal}
            setAddGuest={setAddGuest}
            setShowTransferModal={setShowTransferModal}
          />
        )}
        <div></div>
      </div>

      {/* <div className="h-screen overflow-hidden">
        {isPrinting && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center h-[100vh] bg-white bg-opacity-90">
            <div className="text-lg font-semibold text-black">
              Generating PDF, please wait...
            </div>
          </div>
        )}
        {isPrinting && (
          <div className="fixed inset-0 z-50 flex items-center  justify-center bg-transparent">
            <div
              className="h-full w-full flex justify-center flex-col items-center border  rounded-lg py-10"
              ref={printRef}
            >
              <h2 className="text-center text-[20px] font-semibold text-black mb-10">
                {" "}
                My Ticket
              </h2>
              <DownloadTicket
                isPrinting={isPrinting}
                programDetails={events?.data}
                currentTicket={currentTicket}
                handleDownloadPdf={handleDownloadPdf}
              />
            </div>
          </div>
        )}
      </div> */}
    </>
  );
};

export default ViewTicket;

const SuccessMessage = () => {
  return (
    <div className="flex bg-[#12B76A] rounded-lg  items-center h-[40px] md:h-[48px] pl-3 gap-2 mx-1 py-1 ">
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

      <div>
        <div className="text-[#FFFFFF] text-sm font-semibold">
          You are successfully checked-in!
        </div>
        <div className="text-[#F6F7F9] text-[12px] ">
          12 Sept 2025 at 8:45 am
        </div>
      </div>
    </div>
  );
};

const Noshow = () => {
  return (
    <div className="flex bg-[#FFFFFF] rounded-lg  border border-[#EBEBEB] items-center h-[40px] md:h-[48px] pl-3 gap-2 mx-1 ">
      <div>
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            width="32"
            height="32"
            rx="16"
            fill="#EB4143"
            fillOpacity="0.1"
          />
          <path
            d="M16 6C10.49 6 6 10.49 6 16C6 21.51 10.49 26 16 26C21.51 26 26 21.51 26 16C26 10.49 21.51 6 16 6ZM19.36 18.3C19.65 18.59 19.65 19.07 19.36 19.36C19.21 19.51 19.02 19.58 18.83 19.58C18.64 19.58 18.45 19.51 18.3 19.36L16 17.06L13.7 19.36C13.55 19.51 13.36 19.58 13.17 19.58C12.98 19.58 12.79 19.51 12.64 19.36C12.35 19.07 12.35 18.59 12.64 18.3L14.94 16L12.64 13.7C12.35 13.41 12.35 12.93 12.64 12.64C12.93 12.35 13.41 12.35 13.7 12.64L16 14.94L18.3 12.64C18.59 12.35 19.07 12.35 19.36 12.64C19.65 12.93 19.65 13.41 19.36 13.7L17.06 16L19.36 18.3Z"
            fill="#EB4143"
          />
        </svg>
      </div>

      <span className=" text-sm font-medium">
        This ticket has expired. The event has ended, and this ticket is no
        longer valid.
      </span>
    </div>
  );
};

const TransferredSuccess = ({
  transfer_ticket_status,
  setAddGuestDetails,
  addGuestdetails,
  detailsTicket,
}) => {
  let message;
  switch (transfer_ticket_status) {
    case "accepted":
      message = "Success! Your ticket has been transferred.";
      break;
    case "rejected":
      message = "Transfer declined. Please contact support for help.";
      break;
    default:
      message = "Your ticket transfer is waiting to be approved.";
      break;
  }

  let statusIcon;
  switch (transfer_ticket_status) {
    case "accepted":
      statusIcon = (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            width="32"
            height="32"
            rx="16"
            fill="#5EC064"
            fillOpacity="0.1"
          />
          <path
            d="M16 6.25C14.0716 6.25 12.1866 6.82183 10.5832 7.89317C8.97982 8.96451 7.73013 10.4873 6.99218 12.2688C6.25422 14.0504 6.06114 16.0108 6.43735 17.9021C6.81355 19.7934 7.74215 21.5307 9.10571 22.8943C10.4693 24.2579 12.2066 25.1865 14.0979 25.5627C15.9892 25.9389 17.9496 25.7458 19.7312 25.0078C21.5127 24.2699 23.0355 23.0202 24.1068 21.4168C25.1782 19.8134 25.75 17.9284 25.75 16C25.7473 13.415 24.7192 10.9366 22.8913 9.10872C21.0634 7.28084 18.585 6.25273 16 6.25ZM20.2806 14.2806L15.0306 19.5306C14.961 19.6004 14.8783 19.6557 14.7872 19.6934C14.6962 19.7312 14.5986 19.7506 14.5 19.7506C14.4014 19.7506 14.3038 19.7312 14.2128 19.6934C14.1218 19.6557 14.039 19.6004 13.9694 19.5306L11.7194 17.2806C11.5786 17.1399 11.4996 16.949 11.4996 16.75C11.4996 16.551 11.5786 16.3601 11.7194 16.2194C11.8601 16.0786 12.051 15.9996 12.25 15.9996C12.449 15.9996 12.6399 16.0786 12.7806 16.2194L14.5 17.9397L19.2194 13.2194C19.2891 13.1497 19.3718 13.0944 19.4628 13.0567C19.5539 13.019 19.6515 12.9996 19.75 12.9996C19.8486 12.9996 19.9461 13.019 20.0372 13.0567C20.1282 13.0944 20.2109 13.1497 20.2806 13.2194C20.3503 13.2891 20.4056 13.3718 20.4433 13.4628C20.481 13.5539 20.5004 13.6515 20.5004 13.75C20.5004 13.8485 20.481 13.9461 20.4433 14.0372C20.4056 14.1282 20.3503 14.2109 20.2806 14.2806Z"
            fill="#5EC064"
          />
        </svg>
      );
      break;
    case "rejected":
      statusIcon = (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            width="32"
            height="32"
            rx="16"
            fill="#EB4143"
            fillOpacity="0.1"
          />
          <path
            d="M16 6C10.49 6 6 10.49 6 16C6 21.51 10.49 26 16 26C21.51 26 26 21.51 26 16C26 10.49 21.51 6 16 6ZM19.36 18.3C19.65 18.59 19.65 19.07 19.36 19.36C19.21 19.51 19.02 19.58 18.83 19.58C18.64 19.58 18.45 19.51 18.3 19.36L16 17.06L13.7 19.36C13.55 19.51 13.36 19.58 13.17 19.58C12.98 19.58 12.79 19.51 12.64 19.36C12.35 19.07 12.35 18.59 12.64 18.3L14.94 16L12.64 13.7C12.35 13.41 12.35 12.93 12.64 12.64C12.93 12.35 13.41 12.35 13.7 12.64L16 14.94L18.3 12.64C18.59 12.35 19.07 12.35 19.36 12.64C19.65 12.93 19.65 13.41 19.36 13.7L17.06 16L19.36 18.3Z"
            fill="#EB4143"
          />
        </svg>
      );
      break;
    default:
      statusIcon = (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="32" height="32" rx="16" fill="#E6EDFB" />
          <path
            d="M24.3346 16.0003C24.3346 20.6003 20.6013 24.3337 16.0013 24.3337C11.4013 24.3337 7.66797 20.6003 7.66797 16.0003C7.66797 11.4003 11.4013 7.66699 16.0013 7.66699C20.6013 7.66699 24.3346 11.4003 24.3346 16.0003Z"
            stroke="#094ED2"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19.0914 18.6495L16.5081 17.1078C16.0581 16.8411 15.6914 16.1995 15.6914 15.6745V12.2578"
            stroke="#094ED2"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
  return (
    <div className="flex bg-[#FFFFFF] rounded-lg border-[#EBEBEB]  border items-center p-2 gap-2 mx-1 my-1 ">
      <div className=" shrink-0">{statusIcon}</div>
      <span className=" text-sm font-medium text-left ">{message}</span>
      {transfer_ticket_status === "rejected" ? (
        <a
          href="mailto:support@quantumleap.co.in"
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-[#135AFF] text-sm font-medium hover:underline shrink-0 cursor-pointer"
        >
          Contact Support
        </a>
      ) : (
        <span
          onClick={() => setAddGuestDetails(detailsTicket)}
          className="text-[#135AFF] text-sm font-medium hover:underline shrink-0 cursor-pointer"
        >
          View Details
        </span>
      )}
    </div>
  );
};

const TranferModal = ({ setAddGuest, addGuest, setShowTransferModal }) => {
  return (
    <div className=" flex items-center justify-center w-full h-full fixed top-0 left-0 ">
      <div
        className={`"w-full flex justify-center items-center  py-10  flex-col rounded-xl" ${
          addGuest ? "hidden" : ""
        }`}
      >
        <div
          className={`p-5 w-full   md:w-[406px] h-auto bg-[#fff] md:rounded-2xl space-y-3`}
        >
          <div className="flex justify-between items-center my-2">
            <h2
              className="text-[20px] cursor-pointer rotate-180 "
              onClick={() => setShowTransferModal(false)}
            >
              <ArrowRight color="black" />
            </h2>
            <h2 className="font-semibold text-[20px] text-black">
              {" "}
              Transfer Ticket
            </h2>

            <div className="text-white"></div>
          </div>

          <img src={transferTicket} alt="transferTicket" className="mx-auto" />

          <p className="text-[#666666] text-sm md:text-base text-center">
            Unable to attend? Seamlessly transfer your ticket to a business
            partner, colleague, or family member.
          </p>
          <button
            onClick={() => setAddGuest(true)}
            className={
              "rounded-md border bg-[#1C1C1C] w-full text-white  h-[38px] md:h-[44px] flex justify-center items-center gap-2 "
            }
          >
            <TransferIcon color="#ffffff" />
            <span>Transfer Ticket</span>
          </button>
        </div>
      </div>
    </div>
  );
};
