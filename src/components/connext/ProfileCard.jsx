import { useToast } from "components/shared/ToastManager";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  acceptConnectionRequest,
  connectionReject,
  connectionWithdraw,
} from "services/connextApi";

const ProfileCard = ({ profile, requestType, activeTab, onRemove ,isProficorn }) => {
  // console.log("requestType", requestType);
  const isClickable = (requestType == "sent" || requestType == "received" || activeTab === 1);
  // console.log(!isClickable,"isClickable");
  const navigate = useNavigate();
  const showToast = useToast();
  const [loading, setLoading] = useState(false);
  const [isIgnoreLoading, setIgnoreLoading] = useState(false);

  const {
    fname,
    lname,
    location,
    profile_url: ProfilePic,
    industry,
    user_id,
    id,
  } = profile;

  const handleAccept = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const res = await acceptConnectionRequest(id,isProficorn);
      if (res.status) {
        showToast(res.message, "success");
        return onRemove?.();
      }
    } catch (error) {
      console.error("Error accepting request:", error);
    } finally {
      setLoading(false);
    }
  };

  const goToProfile = () => {
    if (!isClickable) navigate(`/connext-profile/${user_id}`);
  };

  const handleIgnore = async () => {
    if (loading) return;
    setIgnoreLoading(true);
    try {
      const res = await connectionReject(id,isProficorn);
      if (res.status) {
        showToast(res.message, "success");
        onRemove?.();
      }
    } catch (error) {
      console.error("Error ignoring request:", error);
    } finally {
      setIgnoreLoading(false);
    }
  };

  const handleWithdraw = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const res = await connectionWithdraw(id,isProficorn);
      if (res.status) {
        showToast(res.message, "success");
        onRemove?.();
      }
    } catch (error) {
      console.error("Error withdrawing request:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderButton = () => {
    if (activeTab === 0) {
      return (
        <button
          onClick={() => navigate(`/connext-profile/${user_id}`)}
          className="text-[14px] w-full font-medium leading-[14px] cursor-pointer group-hover:bg-[#141414] group-hover:text-white border border-[#141414] py-2 px-5 rounded-full"
        >
          View Profile
        </button>
      );
    }

    if (activeTab === 1) {
      return (
        <button
          onClick={() => navigate(`/chat?type=direct&userId=${user_id}`)}
          className="text-[14px] w-full  font-medium leading-[14px] cursor-pointer group-hover:bg-[#141414] group-hover:text-white border border-[#141414] py-2 px-5 rounded-full"
        >
          Message
        </button>
      );
    }

    if (requestType === "received") {
      return (
        <div className="flex flex-col gap-4 items-center">
          <button
            onClick={handleWithdraw}
            disabled={loading}
            className={`text-[14px] w-full font-medium leading-[14px] border border-[#141414] py-2 px-5 rounded-full ${
              loading
                ? "opacity-50 cursor-not-allowed"
                : "cursor-pointer group-hover:bg-[#141414] group-hover:text-white"
            }`}
          >
            {loading ? "Withdrawing..." : "Withdraw Request"}
          </button>
        </div>
      );
    }

    if (requestType === "sent") {
      return (
        <div className="flex flex-col gap-4 items-center">
          <button
            onClick={handleAccept}
            disabled={loading}
            className={`text-[14px] font-medium leading-[14px] border border-[#141414] py-2 px-5 rounded-full ${
              loading
                ? "opacity-50 cursor-not-allowed"
                : "cursor-pointer group-hover:bg-[#141414] group-hover:text-white"
            }`}
          >
            {loading ? "Accepting..." : "Accept"}
          </button>

          <button
            onClick={handleIgnore}
            disabled={isIgnoreLoading}
            className={`text-[14px] font-medium leading-[14px] py-2 ${
              loading
                ? "text-gray-400 cursor-not-allowed"
                : "hover:text-blue-500 cursor-pointer"
            }`}
          >
            {isIgnoreLoading ? (
              <div className="h-5 w-5 border-b-2 border-yellow-500 rounded-full animate-spin" />
            ) : (
              "Ignore"
            )}
          </button>
        </div>
      );
    }

    return null;
  };

  return (
    <div
      onClick={isClickable ? undefined : goToProfile}
      className="flex  justify-start md:justify-between  md:items-center flex-col md:flex-row text-[#141414] mb-4 border border-[#E0E00] group hover:bg-[#DFE8FF] cursor-pointer rounded-[8px] p-3  "
    >
      <div className="flex  items-start gap-3 flex-1">
        <div
          onClick={() => navigate(`/connext-profile/${user_id}`)}
          className="w-[40px] cursor-pointer border h-[40px] bg-[#FFE175] rounded-full flex justify-center items-center overflow-hidden shrink-0"
        >
          {ProfilePic ? (
            <img
              src={ProfilePic}
              alt="Profile"
              className="w-full h-full object-cover rounded-full bg-white"
            />
          ) : (
            <span className="font-semibold text-sm">
              {fname?.charAt(0)?.toUpperCase()}
              {lname?.charAt(0)?.toUpperCase()}
            </span>
          )}
        </div>

        <div className="text-left space-y-2 ">
          <div
            onClick={() => navigate(`/connext-profile/${user_id}`)}
            style={{
              wordBreak: "break-word",
            }}
            className={`text-[16px] cursor-pointer font-medium line-clamp-1 leading-[130%] ${
              isClickable ? "underline" : ""
            }`}
          >
            {fname} {lname}
          </div>
          <div className="text-[#5278FF] inline-block bg-[rgba(82,120,255,0.08)] text-[12px] rounded-[4px] py-1 px-2 font-medium break-all line-clamp-1 ">
            <span className="line-clamp-1"> {industry || "N/A"}</span>
          </div>
          <div className="text-[#666666] text-[14px] font-normal leading-[135%] tracking-[-0.028px] break-all line-clamp-1 ">
            {location || "N/A"}
          </div>
        </div>
      </div>

      <div className=" md:ml-3 shrink-0 mt-2 md:mt-0">{renderButton()}</div>
    </div>
  );
};

export default React.memo(ProfileCard);
