import {
  abouticon,
  clenderIcon,
  hostIcon,
  invoiceIcon,
  mapIcon,
} from "assets/IconComponents/EventIcons";
import TicketIcon from "assets/IconComponents/TicketIcon";
import { useToast } from "components/shared/ToastManager";
import React, { useCallback, useEffect, useState } from "react";
import ViewTicket from "./ViewTicket";
import { useLocation } from "react-router-dom";
import { DateWithCalendar } from "./EventRegistrationsTabs";
import { useDispatch, useSelector } from "react-redux";
import { fetchEvents } from "@feature/slice/eventsSlice";
import { socket } from "utils/sockets/socket";
import InvoiceIcon from "assets/IconComponents/InvoiceIcon.png";
import { updateEventViewed } from "services/offlineEventApi";
import CalenderIcon, { CalenderIconBlue } from "assets/IconComponents/calenderIcon";

const EventDetail = () => {
  const { state } = useLocation();
  // console.log(state?.event);
  const event = state?.event || [];

  const dispatch = useDispatch();

  const showToast = useToast();
  const [eventId, setEventId] = useState(null);
  // const {auth } = useSelector((state) => state.auth);

  useEffect(() => {
    if (event?._id) {
      const payload = {
        eventId: event._id,
      };
      try {
        const response = updateEventViewed(payload);
        console.log(response);
      } catch (error) {
        console.error("Error updating event viewed:", error);
      }
    }
  }, [event?._id]);

  useEffect(() => {
    if (!eventId) {
      dispatch(fetchEvents());
    }
  }, [!eventId]);

  const updateEventApi = () => {
    dispatch(fetchEvents());
  };

  useEffect(() => {
    socket.on("offlineEventUpdate", updateEventApi);
    socket.on("ticketStatusUpdate", updateEventApi);

    return () => {
      socket.off("offlineEventUpdate", updateEventApi);
      socket.off("ticketStatusUpdate", updateEventApi);
    };
  }, [updateEventApi]);

  const handleDownload = async (taskUrl) => {
    try {
      const response = await fetch(taskUrl, {
        method: "GET",

        mode: "cors",
      });
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download =
        decodeURIComponent(taskUrl.split("/").pop()) || "download.pdf"; // Extract filename from URL or use default
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url); // Clean up
      showToast("Your invoice was downloaded successfully.", "success");
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  const isValidImageUrl = (url) => {
    if (!url || typeof url !== "string") return false;
    // List of valid image extensions
    const validExtensions = [
      ".png",
      ".svg",
      ".jpg",
      ".jpeg",
      ".gif",
      ".bmp",
      ".webp",
    ];
    return validExtensions.some((ext) => url.toLowerCase().endsWith(ext));
  };

  const handleDownloadAllInvoices = async (tickets) => {
    if (!tickets || !Array.isArray(tickets) || tickets.length === 0) return;
    if (tickets.length === 1) {
      const ticket = tickets[0];
      if (!ticket?.invoice_url) {
        showToast(`Your invoice is not uploaded`, "error");
        return;
      }
      try {
        const response = await fetch(ticket.invoice_url, {
          method: "GET",
          mode: "cors",
        });
        if (!response.ok)
          throw new Error(`Failed to fetch invoice for ticket`);
        const blob = await response.blob();
        const filename =
          decodeURIComponent(ticket.invoice_url.split("/").pop()) ||
          "invoice.pdf";
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url); // Clean up after use
        showToast("Your invoice was downloaded successfully.", "success");
      } catch (error) {
        console.error("Download failed:", error);
        showToast("Failed to download invoice.", "error");
      }
    } else {
      try {
        for (let idx = 0; idx < tickets.length; idx++) {
          const ticket = tickets[idx];
          if (!ticket?.invoice_url === null) {
            showToast(`Your invoice is not uploaded for ticket ${idx + 1}`, "error");
            continue;
          }
          const response = await fetch(ticket.invoice_url, {
            method: "GET",
            mode: "cors",
          });
          if (!response.ok)
            throw new Error(`Failed to fetch invoice for ticket ${idx + 1}`);
          const blob = await response.blob();
          const filename =
            decodeURIComponent(ticket.invoice_url.split("/").pop()) ||
            `invoice_ticket${idx + 1}.pdf`;
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          a.remove();
          window.URL.revokeObjectURL(url); // Clean up after use
          // Optionally, wait a bit to avoid browser blocking multiple downloads
          await new Promise((res) => setTimeout(res, 150));
        }
        showToast("All invoices are being downloaded", "success");
      } catch (error) {
        console.error("Download failed:", error);
        showToast("Failed to download invoices.", "error");
      }
    }
  };
  function convertNltoBR({ text }) {
      const htmlContent = text.replace(/\n/g, '<br />');
      return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />;
  }

  return (
    <div className="bg-[#FFFFFF] rounded-lg  md:m-4  pb-10 ">
      <div
        className="h-[150px] flex justify-center items-center rounded-t-xl"
        style={{
          background:
            "linear-gradient(95.22deg, #000000 -32.95%, #154D2A 18%, #238046 68.95%, #FFE000 170.86%)",
        }}
      >
        <img
          src={event?.icon}
          alt={event?.title}
          className="object-contain w-20 h-20"
        />
      </div>

      <div className=" sm:m-2 p-2 grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-7 border border-[#EBEBEB] py-3 px-5 shadow-md rounded-[16px]">
          <h2 className="text-[#141414] font-bold text-[20px] md:text-2xl text-left ">
            {event?.title}
          </h2>

          <div className=" mt-2 ">
            <DateWithCalendar
              start={event.startDateTime}
              end={event.endDateTime}
              changeui={true}
            />

            <DetailRow
              icon={mapIcon}
              title={event?.venu_name}
              description={event?.location}
              actionButton={
                <button
                  className="text-[#135AFF] text-sm hover:underline shrink-0"
                  onClick={() => window.open(event?.location_link, "_blank")}
                >
                  View on map
                </button>
              }
            />
          </div>

          <div className="border-t border-b py-4 my-6">
            <div className={`flex  text-left gap-3 mt-3 items-start`}>
               <span className="flex items-center gap-3">
                  <span className="bg-[#F3F5FF] w-10 h-10 rounded-full flex justify-center items-center shrink-0">
                    {CalenderIconBlue}
                  </span>
                </span>
                 <h2 className="text-[#171A21] font-semibold">
                  Agenda
                </h2>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-3 text-left">
                {event?.day1 && (
                  <div className="flex col-span-2 border border-[#F0F1F3] rounded-[12px]">
                    <div className="border-r border-[#EBEBEB] text-[#747688] p-3">Day 1 </div>
                    <div className="p-3 text-[#171A21]">
                      {convertNltoBR({ text: event?.day1 })}
                    </div>
                  </div>
                )}
                {event?.day2 && (
                  <div className="flex col-span-2 border border-[#F0F1F3] rounded-lg">
                    <div className="border-r border-[#EBEBEB] p-3 text-[#747688]">Day 2 </div>
                    <div className="p-3 text-[#171A21]">{convertNltoBR({ text: event?.day2 })}</div>
                  </div>
                )}
                {event?.day3 && (
                  <div className="flex col-span-2 border border-[#F0F1F3] rounded-lg">
                    <div className="border-r border-[#EBEBEB] p-3 text-[#747688]">Day 3 </div>
                    <div className="p-3 text-[#171A21]">{convertNltoBR({ text: event?.day3 })}</div>
                  </div>
                )}
              </div>
          </div>
          <div className=" border-b py-4 my-6">
            <div className={`flex  text-left gap-3 mt-3 items-start`}>
              <span className="bg-[#F3F5FF] w-10 h-10 rounded-full flex justify-center items-center shrink-0">
                {abouticon}
              </span>
              <div>
                <h2 className="text-[#171A21] font-semibold">
                  About the Event
                </h2>
                <div
                  className="text-[#747688] text-sm mt-3"
                  dangerouslySetInnerHTML={{ __html: event?.about_event }}
                />
              </div>
            </div>
          </div>

          <div>
            <DetailRow icon={hostIcon} title="Hosts" />
            {event?.host?.map((host, index) => (
              <div
                key={index}
                className="flex items-center text-left gap-3 mt-4"
              >
                <span className="bg-[#F3F5FF] w-10 h-10 rounded-full flex justify-center items-center">
                  {host.profile_url && isValidImageUrl(host.profile_url) ? (
                    <img
                      src={host.profile_url}
                      alt={host.name}
                      className="w-8 h-8 object-cover rounded-full"
                      onError={(e) => {
                        e.target.src = "/default-profile.png";
                      }}
                    />
                  ) : (
                    <span className="text-[#171A21] font-semibold text-sm">
                      {host.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </span>
                <div>
                  <h2 className="text-[#171A21] font-medium text-sm">
                    {host.name}
                  </h2>
                  <p className="text-[#747688] text-sm">{host.designation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 w-full">
          <div className="border border-[#EBEBEB] py-3 px-5 shadow-md rounded-[16px]">
            <div>
              <div className="flex items-center text-left gap-3 ">
                <span className="bg-[#F3F5FF] w-10 h-10 rounded-full flex justify-center items-center">
                  <img
                    src={InvoiceIcon}
                    alt="Invoice Icon"
                    className="object-contain"
                  />
                </span>
                <h2 className="text-[#171A21] font-semibold">Invoice</h2>
              </div>
              <p className="text-[#747688] text-sm mt-2 text-left ">
                Download your invoice for the payment for this event here.
              </p>
              <button
                onClick={() => handleDownloadAllInvoices(state?.event?.tickets)}
                className={`font-medium text-sm h-[44px] rounded-lg w-full mt-4 border border-[#000000]`}
              >
                Download Invoice
              </button>
            </div>

            <div className="mt-5 border-t pt-6">
              <div className="flex items-center text-left gap-3 ">
                <span className="bg-[#F3F5FF] w-10 h-10 rounded-full flex justify-center items-center">
                  <TicketIcon color="#135AFF" />
                </span>
                <h2 className="text-[#171A21] font-semibold">Ticket</h2>
              </div>
              <p className="text-[#747688] text-sm mt-2 text-left ">
                View and Download your ticket for this event here.
              </p>
              <button
                onClick={() => setEventId(event?._id)}
                className={`font-medium text-sm h-[44px] rounded-lg w-full mt-4  bg-[#000000] text-white`}
              >
                View Ticket
              </button>
            </div>
          </div>
        </div>
      </div>
      {eventId && (
        <ViewTicket closeModal={() => setEventId(false)} eventId={eventId} />
      )}
    </div>
  );
};

export default EventDetail;

const DetailRow = ({ icon, title, description, actionButton, flgIcon }) => {
  return (
    <div
      className={`flex  text-left gap-3 mt-3 ${
        flgIcon ? "items-start" : "items-center"
      }`}
    >
      <span className="bg-[#F3F5FF] w-10 h-10 rounded-full flex justify-center items-center shrink-0">
        {icon}
      </span>
      <div>
        <h2 className="text-[#171A21] font-semibold">{title}</h2>
        {description && <p className="text-[#747688] text-sm">{description}</p>}
      </div>
      {actionButton && <div className="ml-auto">{actionButton}</div>}
    </div>
  );
};
