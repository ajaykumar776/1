import React from "react";
import { getStatusInfo } from "./getStatusInfo";
import StepperStatus from "./StepperStatus";
import emptyimg from "assets/images/bazaar/emptyImg.svg";
import { useNavigate } from "react-router-dom";
import { CancelIcon, Tickmark } from "assets/IconComponents/EventIcons";

const OrderCard = ({
  id,
  title,
  name,
  date,
  status,
  steps,
  type,
  profile_url,
  onActionClick,
  service,
  user_id,
}) => {
  const navigate = useNavigate();

  const { message, style } = getStatusInfo(status, date);
  const validBanner = service?.images?.find((img) => img);
  return (
    <div className="border border-gray-200 rounded-xl mt-5 overflow-hidden cursor-pointer">
      <div className={`block md:hidden w-full ${style} p-2 capitalize`}>
        {status}
      </div>
      <div className="flex justify-between items-start p-4">
        <div className="flex items-start gap-5 flex-1">
          <div
            onClick={() =>
              type === "buyer" &&
              navigate(`/bazaar/service-details/${service?.id}`, {
                state: { title },
              })
            }
            className="h-[100px]  w-[175px] rounded-md overflow-hidden bg-white border border-gray-200"
          >
            {validBanner ? (
              <img
                src={validBanner}
                alt="Loading..."
                className="object-cover h-full w-full"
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
          <div className="flex flex-col justify-between gap-y-2 flex-1">
            <h1 className="text-base font-medium">{title}</h1>
            <div className="flex items-center gap-x-3 text-gray-600">
              <div
                className="w-6 h-6 bg-gray-300 rounded-full text-center "
                onClick={() => navigate(`/connext-profile/${user_id}`)}
              >
                {profile_url ? (
                  <img
                    src={profile_url}
                    alt="User's avatar"
                    className="w-full h-full rounded-full"
                  />
                ) : (
                  <span   className="text-white text-[14px] font-bold">
                    {name && name[0]?.toUpperCase()}
                  </span>
                )}
              </div>
              <span  onClick={() => navigate(`/connext-profile/${user_id}`)}   className="text-sm font-medium hover:underline">{name}</span>
            </div>
            <div className="text-sm text-gray-500 ">{message}</div>
          </div>
        </div>
        <div className="hidden md:block shrink-0">
          <span className={`py-2 px-4 rounded-lg capitalize ${style}`}>
            {status === "in_progress" ? "In Progress" : status}
          </span>
        </div>
      </div>

      <div className="bg-gray-100 p-4 mt-2 flex justify-between items-center">
        <div className="flex-1 md:max-w-[400px]">
          <StepperStatus steps={steps} orderStatus={status} />
        </div>
        {status === "in_progress" && (
          <div className="hidden md:block">
            <button
              onClick={() => onActionClick(id)}
              className={`${
                type === "buyer"
                  ? "bg-black text-white"
                  : "border border-[#FC3D3D] text-[#FC3D3D] "
              }  px-6 py-2 rounded-lg font-medium`}
            >
              {type === "buyer" ? (
                <span className="flex items-center gap-2">
                  {" "}
                  <Tickmark isActive={true} /> Mark as Completed{" "}
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  {" "}
                  <CancelIcon isActive={true} /> Mark as Cancelled
                </span>
              )}
            </button>
          </div>
        )}
        {status === "cancelled" && (
          <div className="hidden md:block">
            <button
              className={`${
                type === "buyer"
                  ? "border border-[#8F8F8F] text-[#8F8F8F] cursor-not-allowed"
                  : "border border-[#8F8F8F] text-[#8F8F8F] cursor-not-allowed "
              }  px-6 py-2 rounded-lg font-medium`}
            >
              {type === "buyer" ? (
                <span className="flex items-center gap-2">
                  {" "}
                  <Tickmark />
                  Mark as Completed{" "}
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  {" "}
                  <CancelIcon /> Mark as Cancelled
                </span>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderCard;
