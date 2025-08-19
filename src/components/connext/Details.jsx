import DownArrow from "../../assets/IconComponents/DownArrow";
// import verify from "../../assets/icons/verify.svg";
import {
  AcceleratorprofileIcon,
  AchiverprofileIcon,
  ActionTakerIcon,
  ActiveIcon,
} from "../../assets/IconComponents/ProfileIcon";
import {
  CompanyIcon,
  LoactionIcon,
  IndustryIcon,
  IconwebIcon,
} from "../../assets/IconComponents/ConnectIcons";
import Badge from "../shared/Badge";
import proficornicon from "../../assets/images/Proficorn.svg";
import { useNavigate } from "react-router-dom";
import { useToast } from "components/shared/ToastManager";
import { useRef, useState } from "react";
import {
  sendConnectionRequest,
  acceptConnectionRequest,
  connectionReject as rejectConnectionRequest,
  connectionWithdraw as withdrawConnectionRequest,
} from "services/connextApi";
import upgardIcon from "../../assets/icons/upgardIcon.svg";
import { useSelector } from "react-redux";
import ConnextIcon from "assets/icons/connectIcon.svg";
import cx from "classnames";
import useClickOutside from "hooks/useClickOutside";
import { useModal } from "hooks/Modal";
import RemoveConnection from "components/HomeFeed/dataFeeds/RemoveConnection";

const Details = ({
  veiwData: {
    userId,
    name,
    GST,
    companyName,
    LocationArea,
    industry,
    subIndustry,
    businessType,
    website,
    companyDescription,
    connection_status,
    connection_type,
    upgrade,
    connection_id,
    profile_url,
    fname,
    lname,
   
  },
  user_type,
  refreshProfile,
  setActiveOn,
  activeOn,
  setisAppoinmentForm,
  setupGradeUp,
  isProficorn,
}) => {
  const navigate = useNavigate();
  const showToast = useToast();
  const [loading, setLoading] = useState(false);

  const { auth } = useSelector((state) => state.app);
  const currentUserId = auth?.user?._id;

  const [isOpenRemoveOption, setIsOpenRemoveOption] = useState(false);
  const dropdownRef = useRef(null);
  useClickOutside(dropdownRef, () => {
    if (isOpenRemoveOption) {
      setIsOpenRemoveOption(false);
    }
  });

    const  {openModal, closeModal} = useModal()

   const OpenRemoveModal = () => {
    openModal("My Modal Title",  <RemoveConnection
      userId={userId}
      closeModal={closeModal}
      // refreshProfile={refreshProfile}
      // isProficorn={isProficorn}
      connection_id={connection_id}
    />
      ,
     {
      size: " w-full m-4 md:w-[432px] overflow-hidden !rounded-[16px]",
      mode: "modal",
      header: false,
      roudedeCorners: true,
      handleClickOutside: false,
    });
  };

  //  Siva need to change
  const ProficornTag = false;
  const handleAction = async (actionType) => {
    try {
      setLoading(true);
      let res;

      switch (actionType) {
        case "connect":
          res = await sendConnectionRequest(userId, isProficorn);
          break;
        case "accept":
          res = await acceptConnectionRequest(connection_id, isProficorn);
          break;
        case "reject":
          res = await rejectConnectionRequest(connection_id, isProficorn);
          break;
        case "withdraw":
          res = await withdrawConnectionRequest(connection_id, isProficorn);
          break;
        default:
          console.error("Invalid action type:", actionType);
          return;
      }
      if (!res?.status) {
        showToast(res?.message || "Failed to perform action.", "error");
        return;
      }
      showToast(res?.message || "Action completed", "success");
      refreshProfile();
    } catch (error) {
      console.error("Action error:", error);
      showToast(error.message || "Failed to perform action.", "error");
    } finally {
      setLoading(false);
    }
  };

  const renderActionButtons = () => {
    switch (connection_status) {
      case 0:
        return (
          <div>
            {auth?.user?.isProficorn && isProficorn ? (
              <button
                disabled={loading}
                className={`w-[200px] text-white rounded-[75px] text-[16px] font-semibold leading-[100%] py-3 px-6 mt-2 ${
                  loading ? "bg-gray-400" : "bg-[#141414] cursor-pointer"
                }`}
                onClick={() => handleAction("connect")}
              >
                {loading ? "Processing..." : "+ Connect"}
              </button>
            ) : upgrade ? (
              <button
                disabled={loading}
                className={`w-full bg-white rounded-[75px] text-black text-[16px] font-semibold leading-[100%] border border-[#FFA31A] py-3 px-6 mt-2 flex items-center justify-center gap-x-3 `}
                onClick={() => setupGradeUp(true)}
              >
                <img src={upgardIcon} alt="upgrade" />
                {loading ? "Processing..." : "Upgrade to Connect"}
              </button>
            ) : (
              <button
                disabled={loading}
                className={`w-[200px] text-white rounded-[75px] text-[16px] font-semibold leading-[100%] py-3 px-6 mt-2 ${
                  loading ? "bg-gray-400" : "bg-[#141414] cursor-pointer"
                }`}
                onClick={() => handleAction("connect")}
              >
                {loading ? "Processing..." : "+ Connect"}
              </button>
            )}
          </div>
        );
      case 1:
        if (connection_type === "sender") {
          return (
            <button
              className={`w-[200px] text-white rounded-[75px] text-[16px] font-semibold leading-[100%] py-3 px-6 mt-2 ${
                loading ? "bg-gray-400" : "bg-[#141414] cursor-pointer"
              }`}
              onClick={() => handleAction("withdraw")}
              disabled={loading}
            >
              {loading ? "Processing..." : "Withdraw Request"}
            </button>
          );
        } else {
          return (
            <div className="flex gap-3 mt-2">
              <button
                className="bg-[#141414] text-white py-1.5 px-4 rounded-full min-w-[150px]"
                onClick={() => handleAction("accept")}
                disabled={loading}
              >
                Accept
              </button>
              <button
                className="bg-[#141414] text-white py-1.5 px-4 rounded-full min-w-[150px]"
                onClick={() => handleAction("reject")}
                disabled={loading}
              >
                Reject
              </button>
            </div>
          );
        }
      case 2:
        return (
          <div className="flex gap-3 mt-2">
            <button
              className="bg-black text-white py-2 px-4 rounded-full"
              onClick={() => navigate(`/chat?type=direct&userId=${userId}`)}
            >
              Message
            </button>
            <button
              className="bg-black text-white py-2 px-4 rounded-full"
              onClick={() => setisAppoinmentForm(true)}
            >
              Book Appointment
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  const getBadgeDetails = (user_Type) => {
    switch (user_Type) {
      case "MBA":
        return {
          bgColor: "linear-gradient(to right, #EAC66F, #FFF38F, #C9A43C)",
          textColor: "#141414",
          Icon: AchiverprofileIcon,
          title: "Achiever",
        };
      case "GAP":
        return {
          bgColor:
            "linear-gradient(94deg, #C7C8CA 0%, #E8E8E9 64.82%, #C6C7C9 103.3%)",
          textColor: "#141414",
          Icon: AcceleratorprofileIcon,
          title: "Accelerator",
        };
      case "PACE":
        return {
          bgColor:
            "linear-gradient(94deg, #3B8E71 0%, #49C297 65.08%, #3B8E71 103.3%)",
          textColor: "#141414",
          Icon: ActionTakerIcon,
          title: "Action Taker",
        };
      case "BSW":
        return {
          bgColor: "linear-gradient(91deg, #985FC5 6.58%, #58128D 109.66%)",
          textColor: "#FFFFFF",
          Icon: ActiveIcon,
          title: "Active",
        };
      default:
        return {
          bgColor: "linear-gradient(to right, #BDBDBD, #EEEEEE)",
          textColor: "#646259",
          Icon: ActiveIcon,
          title: "Guest",
        };
    }
  };

  const { bgColor, textColor, Icon, title } = getBadgeDetails(user_type);

  const handelroute = () => {
    if (activeOn === true) {
      setActiveOn(false);
    }
    if (activeOn === false) {
      navigate(-1);
    }
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-7 ">
        <div className="bg-[#FFFFFF] col-span-2 w-full p-2 rounded-[12px] shadow-md mt-4">
          <div className="flex justify-between items-start">
            <div className="flex gap-2 items-start">
              <div
                className="rotate-90 cursor-pointer"
                onClick={() => handelroute()}
              >
                <DownArrow color="#000000" />
              </div>
              <div className="w-[80px] h-[80px] bg-black/20 rounded-full mt-2 overflow-hidden border shrink-0">
                {profile_url ? (
                  <img
                    src={profile_url}
                    alt="Profile"
                    className="object-cover h-full w-full"
                    onError={(e) => {
                      e.target.src = "https://placehold.co/28x28";
                    }}
                  />
                ) : (
                  <div className="bg-[#FFD763] flex justify-center items-center h-full w-full">
                    <span className="text-black font-bold text-[20px]">
                      {fname?.charAt(0)?.toUpperCase()}

                      {lname?.charAt(0)?.toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
              <div className="pt-2">
                <div className="flex gap-2 items-center">
                  <div className="text-[#141414] text-[20px] font-semibold line-clamp-1 text-left">
                    {name}
                  </div>
                  {/* {GST && (
                  <div className="flex gap-1 bg-[#EEF3FF] p-2 rounded-md">
                    <img src={verify} alt="verify" className="object-contain" />
                    <span className="text-[#2C5BFF] text-[12px] font-medium">
                      GST Verified
                    </span>
                  </div>
                )} */}
                </div>
                {currentUserId == userId ? (
                  ""
                ) : (
                  <div className="flex items-center">
                    {renderActionButtons()}
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge
                bgColor={bgColor}
                Icon={Icon}
                title={title}
                textColor={textColor}
              />
          {  connection_status == 2 &&  <div>
                <div
                  className="flex flex-col cursor-pointer px-2 rounded-md justify-center items-center space-y-1"
                  onClick={() => setIsOpenRemoveOption(!isOpenRemoveOption)}
                >
                  <div className="w-[3px] h-[3px] bg-[#3D3D3D] rounded-full"></div>
                  <div className="w-[3px] h-[3px] bg-[#3D3D3D] rounded-full my-[2px]"></div>
                  <div className="w-[3px] h-[3px] bg-[#3D3D3D] rounded-full"></div>
                </div>

                {isOpenRemoveOption && (
                  <div
                      ref={dropdownRef}
                    className={cx(

                      "absolute right-4 mt-3 w-[200px] z-10 bg-white border shadow-lg rounded-lg overflow-hidden"
                    )}
                  >
                    <div

                      onClick={() => {
                        OpenRemoveModal();
                        // setIsOpenRemoveOption(false);
                      }}
                     className="flex justify-start  items-center gap-2 px-2 py-2 hover:bg-gray-100 cursor-pointer">
                      <img
                        src={ConnextIcon}
                        alt="Remove Connection"
                        className="object-contain"
                      />
                      <button
                        className="w-full text-left text-[14px] font-medium"
                        //  onClick={() => {
                        //    setRemoveConnection(true);
                        //    setIsOpenRemoveOption(false);
                        //  }}
                      >
                        Remove Connection
                      </button>
                    </div>
                  </div>
                )}
              </div>}
            </div>
          </div>

          <div className="border-t border-[#EBEBEB] mt-4 mx-4 py-2 flex flex-col md:flex-row justify-between items-center">
            <div className="flex gap-5">
              <CompanyInfo
                icon={<CompanyIcon />}
                companyName={companyName}
                companyType="Company"
              />
              <div className="border-l border-[#E0E0E0] h-12 mx-5"></div>
              <CompanyInfo
                icon={<LoactionIcon />}
                companyName={LocationArea}
                companyType="Location"
              />
            </div>

            {ProficornTag && (
              <div className="shrink-0 mt-3 md:mt-0">
                <div className="text-[14px] text-[#8f8f8f] font-normal md:text-right">
                  Proficorn Attendee
                </div>
                <div className="flex gap-x-3">
                  {["May 2025", "Dec 2025"].map((month, idx) => (
                    <div
                      key={idx}
                      className="bg-[#E6EDE8] rounded-[4px] flex gap-2 items-center p-[8px] py-[4px]"
                    >
                      <img
                        src={proficornicon}
                        alt="Proficorn"
                        className="object-contain w-4 h-4"
                      />
                      <span className="text-[#164D2A] text-[12px] font-medium">
                        {month}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <>
          <div className="bg-white p-4 col-span-2 md:col-span-1 rounded-[12px] shadow-md border border-[#E0E0E0] ">
            <CompanyInfo
              icon={<IndustryIcon />}
              companyName={industry}
              companyType="Industry"
            />
            <div className="border-t border-[#E0E0E0] my-2"></div>
            <CompanyInfo
              icon={<IndustryIcon />}
              companyName={subIndustry}
              companyType="Sub-Industry"
            />
          </div>

          <div className="bg-white p-4   col-span-2 md:col-span-1 rounded-[12px] shadow-md border border-[#E0E0E0]">
            <CompanyInfo
              icon={<IndustryIcon />}
              companyName={businessType}
              companyType="Business Type"
            />
            <div className="border-t border-[#E0E0E0] my-2"></div>
            <CompanyInfo
              icon={<IconwebIcon />}
              companyName={website}
              companyType="Website"
            />
          </div>
          <div className="bg-white col-span-2 p-4 rounded-[12px] shadow-md border border-[#E0E0E0]">
            <CompanyInfo icon={<CompanyIcon />} companyName="About Company" />
            <div className="text-[#666] text-[14px] text-left leading-[140%] mt-2 pl-12 break-words whitespace-pre-wrap overflow-hidden">
              {companyDescription
                ? companyDescription
                : "No description available."}
            </div>
          </div>
        </>
      </div>
    </>
  );
};

export default Details;

const CompanyInfo = ({ icon, companyName, companyType }) => {
  const isLikelyURL = (str) => {
    try {
      // Basic pattern to detect domain-like strings
      return (
        /^https?:\/\//i.test(str) ||
        /^www\./i.test(str) ||
        /^[a-z0-9-]+(\.[a-z]{2,}){1,}$/i.test(str)
      );
    } catch {
      return false;
    }
  };

  const formatURL = (str) => {
    if (/^https?:\/\//i.test(str)) {
      return str;
    }
    return `https://${str}`;
  };

  const shouldLink = companyName && isLikelyURL(companyName);
  const formattedURL = shouldLink ? formatURL(companyName) : null;

  return (
    <div className="flex items-center text-left gap-x-3">
      <div className="bg-[#EBF1FE] p-1 rounded-full">{icon}</div>
      <div className="ml-2">
        <div className="text-[#8F8F8F] text-[14px] line-clamp-1">
          {companyType}
        </div>
        <div className="text-[#141414] text-[16px] font-medium line-clamp-1">
          {shouldLink ? (
            <a
              href={formattedURL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-[16px] font-medium line-clamp-1"
            >
              {companyName}
            </a>
          ) : (
            companyName
          )}
        </div>
      </div>
    </div>
  );
};
