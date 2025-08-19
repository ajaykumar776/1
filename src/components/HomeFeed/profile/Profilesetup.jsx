import React, { useEffect } from "react";
import trophyCup from "assets/images/trophyCup.svg";
import {
  ActionTakerIcon,
  ActiveIcon,
  AchieverIcon,
  AcceleratorIcon,
} from "../../../assets/IconComponents/ProfileIcon";
import TabProfile from "./TabProfile";
import { useNavigate } from "react-router-dom";
import ArrowIcon from "assets/IconComponents/ArrowIcon";
import { useDispatch, useSelector } from "react-redux";
import { getMyProfile, logout } from "@feature/slice/appSlice";
import cx from "classnames";
import userIcon from "assets/images/userIcon.svg";
import { useModal } from "hooks/Modal";
import logoutIcon from "assets/icons/logoutIcon.svg";
// import DownArrow from "assets/IconComponents/DownArrow";

const Profilesetup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);
  const UserType = c_user ? c_user?.program_type?.type : "";
  

  useEffect(() => {
    if (c_user === null) {
      dispatch(getMyProfile());
    }
  });
  const { openModal, closeModal } = useModal();

  const levelData = [
    {
      icon: ActiveIcon,
      label: "Active",
      textcolor: "#9D4cdc",
      gradientFrom: "from-[#BD77F3]",
      gradientTo: "to-[#390C5B]",
      isActive: UserType === "BSW",
      textColor  : "text-[#BC78F2]"
    },
    {
      icon: ActionTakerIcon,
      label: "Action Taker",
      textcolor: "#3DE5A9",
      gradientFrom: "from-[#3B8E71]",
      gradientTo: "to-[#3DE5A9]",
      isActive: UserType === "PACE",
      textColor  : "text-[#3DE5A9]"
    },
    {
      icon: AcceleratorIcon,
      label: "Accelerator",
      textcolor: "#6E6E6E",
      gradientFrom: "from-[#ACAAAA]",
      gradientTo: "to-[#6E6E6E]",
      isActive: UserType === "GAP",
      textColor  : "text-[#E2D9E9]"

    },
    {
      icon: AchieverIcon,
      label: "Achiever",
      textcolor: "#c9a43c",
      gradientFrom: "from-[#EAC66F]",
      gradientTo: "to-[#FFF38F]",
      isActive: UserType === "MBA",
      textColor  : "text-[#EAC66F]"

    },
  ];

  const handleOpenModal = () => {
    openModal(
      "My Modal Title",
      <div className="p-2 flex justify-center items-center flex-col space-y-3">
        <img src={logoutIcon} alt="" className="w-[40px] h-[40px]" />
        <h1 className="text-[16px] md:text-[20px] font-semibold">Logout </h1>
        <p className="text-[12px] md:text-[16px]">
          Are you sure you want to log out?
        </p>
        <div className="flex justify-between w-[80%] gap-x-4">
          <button
            onClick={closeModal}
            className="border border-black rounded-full w-full py-2 "
          >
            {" "}
            Cancel{" "}
          </button>
          <button
            onClick={() => {
              dispatch(logout()).then(() => {
                closeModal();
              });
            }}
            className="border border-black bg-black text-white w-full rounded-full py-2 "
          >
            {" "}
            Logout{" "}
          </button>
        </div>
      </div>,
      {
        size: "w-[400px]",
        mode: "modal",
        header: false,
      }
    );
  };

  return (
    <div className=" space-y-2 max-w-[1440px] mx-auto p-3">
      <div className="bg-white h-[80px] fixed top-0 left-0 w-full z-30 md:hidden  p-4 flex justify-between items-center">
        <div>
          <div className="flex items-center gap-3">
            {/* <div className="rotate-90" onClick={() => navigate(-1)}>
                <DownArrow/>
            </div> */}
            <div className="bg-white border rounded-full w-10 h-10 flex justify-center items-center">
              {c_user?.profile_url ? (
                <img
                  src={c_user.profile_url}
                  alt="profile"
                  className="bg-[#FFD763]  w-full h-full rounded-full object-cover"
                />
              ) : (
                <div className="bg-[#FFD763]  w-full h-full rounded-full flex justify-center items-center text-[#141414] text-[13px] leading-[19px] font-semibold">
                  {c_user?.fname?.charAt(0)?.toUpperCase()}
                  {c_user?.lname?.charAt(0)?.toUpperCase()}
                </div>
              )}
            </div>

            <div className="text-[16px] font-semibold leading-[22px]">
              {c_user?.fname ? c_user?.fname : c_user?.name} {""}
              {c_user?.lname ? c_user?.lname : ""}
            </div>
          </div>
        </div>
        <div
          className="text-[#1C1C1C] font-medium text-sm cursor-pointer"
          onClick={handleOpenModal}
        >
          {" "}
          Log out
        </div>
      </div>
      <div className="grid xl:grid-cols-2 gap-5 mb-4 mt-2 md:mt-0">
        {/* Journey Section */}
        <div className="bg-[#FFFFFF] rounded-[24px] border-2 border-[#E6DFCA] overflow-hidden sm:pb-3 xl:pb-0 ">
          <div
            className="text-left p-4  rounded-t-[20px] relative"
            style={{
              background: `
                ${
                  UserType === "BSW"
                    ? "linear-gradient(90.76deg, #9C2CF3 6.58%, #390C5B 109.66%)"
                    : ""
                }
                ${
                  UserType === "PACE"
                    ? "linear-gradient(93.65deg, #3B8E71 0%, #3DE5A9 103.3%)"
                    : ""
                }
                ${
                  UserType === "GAP"
                    ? "linear-gradient(93.65deg, #ACAAAA 0%, #6E6E6E 58.37%, #ACAAAA 103.3%)"
                    : ""
                }
                ${
                  UserType === "MBA"
                    ? "linear-gradient(90.76deg, #EAC66F 6.58%, #FFF38F 59.77%, #C9A43C 102.54%)"
                    : ""
                }
              `,
            }}
          >
            <span
              className={cx(
                "text-[16px] lg:text-[18px] font-normal text-white",
                {
                  "!text-black": UserType === "MBA",
                }
              )}
            >
              You are at{" "}
              <span className="font-semibold">
                “{c_user?.program_type?.label}”
              </span>{" "}
              level
            </span>

            <img
              src={userIcon}
              alt="userIcon"
              className="absolute top-1 right-3 md:right-[30%]"
            />
          </div>

          {/* Cards Section */}
          <div className="hidden md:grid grid-cols-4 gap-2 mx-4 my-5 items-baseline">
            {levelData.map(
              (
                { icon: Icon, label, gradientFrom, gradientTo, isActive ,textColor },
                index
              ) => (
                <div
                  key={index}
                  className={cx(
                    "bg-[#444343] border border-[#444343] rounded-[10px] px-3 py-3 cursor-pointer flex flex-col justify-items-start items-start ",
                    {
                      "bg-gradient-to-r  font-medium": isActive,
                      [`${gradientFrom} ${gradientTo}`]: isActive,
                    }
                  )}
                >
                  <Icon isActive={isActive} />
                  <div>
                    <span
                      className={cx(
                        `text-[14px] font-medium mt-2 ${textColor}`,
                        { " !text-[#141414]": isActive }
                      )}
                    >
                      {label}
                    </span>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* Program Details Section */}
        <div className="bg-white rounded-[24px] border border-[#96781E] overflow-hidden relative">
          <img
            src={trophyCup}
            alt="trophyCup"
            className="absolute top-0 md:top-4 right-3 md:right-10 "
          />
          {/* Program Title */}
          <div className="text-left text-[#96781E] text-[12px] md:text-[16px] leading-[20px] font-semibold m-2 pl-2 md:pl-0 md:m-4">
            Program Details
          </div>

          {/* Program Info */}
          <div className="bg-[#F1EDE1] border-t border-[#BAB4A2] p-4 text-left h-full">
            <div className="text-[#141414] text-[14px] md:text-[20px] leading-[20px] font-semibold">
              Program name:{" "}
              {
                // c_user?.bubble_ref_data?.current_main_program
                c_user?.bubble_ref_data?.[
                  c_user?.bubble_ref_data?.current_main_program + "BatchCode"
                ]
              }
            </div>
            <div
              onClick={() => navigate("/connext")}
              className="text-[#5278FF] text-[12px] md:text-[16px] leading-[20px] font-medium md:pt-3 cursor-pointer hover:underline flex  items-center"
            >
              Connect with your community&nbsp;
              <span className="mt-1">
                <ArrowIcon color="#5278FF" />
              </span>
            </div>
          </div>

          {/* Date Info */}
          <div className="grid grid-cols-2 gap-3 text-[14px] leading-[20px] hidden ">
            <div className="p-3">
              <div className="text-[#7A7A7A]">Start date</div>
              <div className="text-[#141414]">24-02-2024</div>
            </div>
            <div className="border-l border-[#E0E0E0] p-3">
              <div className="text-[#7A7A7A]">End date</div>
              <div className="text-[#141414]">24-02-2024</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Profile Component */}
      <TabProfile user={c_user} />
    </div>
  );
};

export default Profilesetup;
