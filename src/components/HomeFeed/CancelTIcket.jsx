import React from "react";
import submittedIcon from "../../assets/icons/submittedTicketc.svg";
import CommonBtn from "components/shared/CommonBtn";

export const SuccessTicketModel = ({
  successTicket,
  setsuccessTicket,
  setRaiseTicket,
}) => {
  if (!successTicket) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-10 md:z-50">
      <div
        className="max-w-[491px] mx-10 bg-white relative rounded-[18px] overflow-hidden shadow-[8px_8px_20px_0px_rgba(28,28,28,0.05)] md:m-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col space-y-3 p-3 md:p-5 lg:p-10 xl:p-14 ">
          <img
            src={submittedIcon}
            alt="submittedIcon"
            className="w-[90px] md:w-[113px] h-[90px] md:h-[113px] mx-auto"
          />

          <div className="text-[20px] md:text-[24px] font-bold leading-[140%]">
            Ticket has been submitted, Please check the mail
          </div>

          <div className="text-[#8F8F8F] font-normal text-[14px] md:text-base leading-[145%] ">
            Thank you for submitting your Ticket. We will review your concern
            and address a suitable solution shortly!
          </div>
        </div>

        <div className="bg-[#F7F7FB] flex justify-center items-center py-4 w-full">
          <CommonBtn
            label="Continue"
            onClick={() => {
              setsuccessTicket(false);
              setRaiseTicket(false);
            }}
            className="max-w-[243px] mx-auto"
          />
        </div>
      </div>
    </div>
  );
};

export const CancelTicketModel = ({
  ticketCancel,
  setTicketCancel,
  setRaiseTicket,
}) => {
  if (!ticketCancel) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-10 md:z-50">
      <div
        className="max-w-[432px] mx-10 bg-white relative rounded-[18px] overflow-hidden shadow-[8px_8px_20px_0px_rgba(28,28,28,0.05)] md:m-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col space-y-3 p-3 md:p-5 lg:p-10 xl:p-14 ">
          <img
            src={submittedIcon}
            alt="submittedIcon"
            className="w-[90px] md:w-[113px] h-[90px] md:h-[113px] mx-auto"
          />

          <div className="text-[20px] md:text-[24px] font-bold leading-[140%]">
            Are you sure you want to discard now?
          </div>
        </div>

        <div
          className="bg-[#F7F7FB] flex justify-center items-center flex-col gap-3
           p-4 w-full"
        >
          <CommonBtn
            onClick={() => {
              setTicketCancel(false);
              setRaiseTicket(false);
            }}
            label="Discard now"
          />

          <CommonBtn
            onClick={() => setTicketCancel(false)}
            label=" Cancel"
            variant="secondary"
          />
        </div>
      </div>
    </div>
  );
};
