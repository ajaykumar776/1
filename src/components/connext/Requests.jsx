import React, { useState } from "react";
import fristPostImg from "../../assets/images/fristPostImg.svg";
import { getInitials } from "../../utils/stringUtils";
import { useNavigate } from "react-router-dom";

import notYet from "../../assets/images/notYet.svg";

const Requests = ({ title,receivedConnectionRequest, isProficorn = false }) => {
  const navigate = useNavigate();

  return (
    <>
      <div className="bg-white rounded-[16px] overflow-hidden pb-4  scrollbar-hide">
        <div
          className="py-4 w-full flex items-center bg-cover bg-no-repeat justify-between px-5 text-white"
          style={{ backgroundImage: `url(${fristPostImg})` }}
        >
          <span className="text-[16px] lg:text-[18px] font-normal text-[#FFFFFF]">
            {title || "Requests"} 
          </span>
        </div>
        <div className="w-full">
          {Array.isArray(receivedConnectionRequest) &&
          receivedConnectionRequest.length > 0 ? (
            <div>
              {receivedConnectionRequest.map((user, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center group gap-2 hover:bg-[#DFE8FF] text-[#141414]  border-b p-4"
                >
                  <div className="flex items-start justify-start gap-3">
                    <div 
                    onClick={() => navigate(`/connext-profile/${user.user_id}`)}
                    className="w-10 h-10 bg-[#FFE175] overflow-hidden rounded-full flex justify-center items-center shrink-0">
                          {user.profile_url ? (
                            <img
                              src={user.profile_url}
                              alt="Profile"
                              className="w-full h-full rounded-full object-cover"
                            />
                          ) : (
                            <span className="font-semibold text-sm">
                              {user?.fname?.charAt(0)?.toUpperCase()}
                              {user?.lname?.charAt(0)?.toUpperCase()}
                            </span>
                          )}
                        </div>
                    <div className="text-left space-y-3 ">
                      <div className="text-[16px] font-medium leading-[100%] break-all line-clamp-1">
                        {user.fname} {user.lname}
                      </div>
                      <div className="text-[#5278FF] break-all line-clamp-1 bg-[rgba(82,120,255,0.08)] text-[12px] rounded-[4px] py-1 px-2 font-medium ">
                        {user.industry}
                      </div>
                      <div className="text-[#666666] text-[14px] font-normal leading-[100%] tracking-[-0.028px]">
                        {user.location}
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-center items-center shrink-0">
                    <button
                      onClick={() =>
                        navigate(`/connext-profile/${user.user_id}`)
                      }
                      className="text-[14px] font-medium leading-[14px] border group-hover:bg-[#141414] group-hover:text-white border-[#141414] py-2 px-5 rounded-full"
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              ))}
              <div
                  onClick={() => navigate("/connext#requests")}
                  className="text-[#141414] text-center text-[14px] pt-4 font-medium leading-[14px] hover:underline decoration-solid decoration-auto decoration-skip-ink-none underline-offset-auto underline-from-font cursor-pointer"
              >
                View All
              </div>
            </div>
          ) : (
            <div className="py-10 text-center">
              <img src={notYet} alt="notYet" className="mx-auto mb-4" />
              <p className="text-[#141414] text-[18px] font-medium leading-[100%] my-2">
                You currently have no connection requests.  
              </p>
              <p className="text-[#525252] text-[15px] font-medium leading-[100%]">
                Please add connections to grow your network.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Requests;
