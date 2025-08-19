import {
  clenderIcon,
  loactionICon,
  Proficon,
  profileIcon,
} from "assets/IconComponents/EventIcons";
import { QRCodeCanvas } from "qrcode.react";
import React from "react";
import { DateWithCalendarset } from "./GuestTicket";
import moment from "moment";

const DownloadTicket = ({
  isPrinting,
  programDetails = "",
  currentTicket,
  handleDownloadPdf,
}) => {
  const {
    startDateTime = "",
    endDateTime = "",
    location = "",
    title = "",
    icon = "",
  } = programDetails?.[0] || {};

  console.log(programDetails, "programDetails");

  const {
    fname = "",
    lname = " ",
    email = "",
    phone = " ",
    updatedAt = " ",
    qr_code_info = "",
    transaction_id = "",
  } = currentTicket || {};

  return (
    <div className="!rounded-2xl overflow-scroll ">
      <div
        className={`"!rounded-2xl overflow-scroll  max-w-[410px]" ${
          isPrinting ? " pb-10" : "max-h-[90vh]"
        }`}
      >
        <div
          className="h-[130px] flex items-center justify-center w-full"
          style={{
            background:
              "linear-gradient(95.22deg, #000000 -32.95%, #154D2A 18%, #238046 68.95%, #FFE000 170.86%)",
          }}
        >
          {icon && (
            <img
              src={icon}
              alt="img"
              className="w-[67px] h-[67px] object-contain mx-auto"
              // crossOrigin="anonymous"
              // onLoad={handleDownloadPdf}
            />
          )}
        </div>

        <div className="bg-[#F5F5F5] p-4">
          <div className="bg-[#FFFFFF] rounded-xl p-4 text-left flex  flex-col gap-y-4">
            <h1 className="text-[20px] font-semibold">{title}</h1>
            <div className="flex items-center gap-4">
              <span className="shrink-0">{clenderIcon}</span>
              <div>
                <DateWithCalendarset start={startDateTime} end={endDateTime} />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="shrink-0">{loactionICon}</span>
              <div>
                <h1>
                  <p className={`"opacity-50" ${isPrinting ? "-mt-4" : ""}`}>
                    {" "}
                    {location}
                  </p>
                </h1>
              </div>
            </div>
          </div>

          <div className=" mx-auto overflow-hidden rounded-2xl  my-4 ">
            <div className="bg-white relative z-10 shadow-[0px_4px_8px_0px_#7D7C7C3D] rounded-2xl border border-[#EBEBEB]">
              <div className="flex justify-center items-center py-6">
                <div>
                  <div className="w-[200px] h-[200px] rainbow pb-2 ">
                    <div className="bg-[#fff] h-full w-full rounded-[4px] flex justify-center items-center">
                      <QRCodeCanvas value={qr_code_info} size={180} />
                    </div>
                  </div>
                  <span className="text-[10px] text-[#A2A8BD] py-4">
                    Transaction ID: {transaction_id?.slice(0, 10)}...
                    {transaction_id?.slice(-10)}
                  </span>
                </div>
              </div>

              <div className="relative rounded-b-2xl w-full flex justify-center border-t border-dashed items-center py-8">
                <div className="circle-cut -left-4  bg-[#F5F5F5] top-0 -translate-x-1/2  "></div>
                <div className="circle-cut -right-4 bg-[#F5F5F5]  top-0 translate-x-1/2  "></div>

                <div className="text-[#171A21] text-sm space-y-2  text-center font-medium h-full">
                  <h2>{fname + " " + lname}</h2>
                  <p>{email}</p>
                  <h2>{phone}</h2>
                  {/* <p className="text-[#A2A8BD] text-[12px]">
                    Checked in at:{" "}
                    {moment(updatedAt).format("h:mm a, D MMM YYYY")}
                  </p> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadTicket;
