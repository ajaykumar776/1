import React, { useEffect, useRef, useState } from "react";
import { ChatIcon } from "../../assets/homeIcons/iconSetup";
import DownArrow from "../../assets/IconComponents/DownArrow";
import { useNavigate, useLocation } from "react-router-dom";
import { getMyProfile, logout } from "@feature/slice/appSlice";
import { useDispatch, useSelector } from "react-redux";
import AllNotification from "./AllNotification";
import profileIcon from "../../assets/icons/profileIcon.svg";
import HelpSupport from "../../assets/icons/HelpSupport.svg";
import logoutIcon from "../../assets/icons/logoutIcon.svg";
import raiseTicketIcon from "../../assets/icons/raiseTicket.svg";
import RaiseTicket from "./RaiseATicket";
import useClickOutside from "hooks/useClickOutside";
import getRouteContent from "./RoutesSetup";
import cx from "classnames";
import { useModal } from "hooks/Modal";
import LogoutPopup from "components/shared/LogoutPopup";
import logoutImg from "assets/icons/LogoutImg.svg";
import WelcomeProficorn from "components/proficorn/WelcomeProficorn";

const NavbarHome = ({
  searchQuery,
  handleSearchChange,
  setSearchQuery,
  setSearchInput,
  blur = false, // Added blur prop to control blur effect
}) => {
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    notifications: stateNotifications,
    unreadMessageCount: stateUnreadCount,
  } = useSelector((state) => state.notifications);

  const { pathname: currentPath } = useLocation();

  // console.log(currentPath);

  

  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);

  useEffect(() => {
    if (c_user === null) {
      dispatch(getMyProfile());
    }
  });

  const { state } = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const [NotificationModal, setNotificationModal] = useState(false);
  const [raiseTicket, setRaiseTicket] = useState(false);

  const { openModal, closeModal } = useModal();
  useClickOutside(dropdownRef, () => setIsDropdownOpen(false));

  const dropdownItems = [
    {
      label: "My Profile",
      onClick: () => navigate("/profile"),
      icon: profileIcon,
    },
    {
      label: "Help & Support",
      onClick: () => navigate("/help-center"),
      icon: HelpSupport,
    },
    ...(c_user?.email?.endsWith("@quantumleap.co.in")
      ? [
          {
            label: "Raise a Ticket",
            onClick: () => {
              if (
                window.open(
                  "https://resolve.qloneapp.com/resolve?email=" + c_user?.email,
                  "_blank"
                )
              ) {
                return;
              }
            },
            icon: raiseTicketIcon,
            hide: true,
          },
        ]
      : []),
    {
      label: "Logout",
      onClick: () => {
        handleOpenModal();
      },
      icon: logoutIcon,
    },
  ];
  // Later -TODO: Need a better way to handle this need a component that accepts data from the state and affect throughout the app so
  //       So, Dynamically pass the data to the component and use the data in the component
  // const renderRouteContent = {
  //   "/chat": (
  //     <Link
  //       to={-1}
  //       className="bg-[#FFFFFF1A] px-2 py-1 rounded-full left-2 hidden md:inline-flex items-center"
  //     >
  //       <DownArrow className="text-black rotate-90" size="w-5 h-5" />
  //       <span className="text-black ml-1 text-[20px] font-medium leading-[100%]">
  //         Chat
  //       </span>
  //     </Link>
  //   ),
  //   "/growth": (
  //     <span className="text-black ml-1 text-[20px] font-bold leading-[100%]">
  //       Growth
  //     </span>
  //   ),
  //   "/growth/resourceview": (
  //     <span className="text-black ml-1 text-[20px] font-bold leading-[100%]">
  //       Resource View
  //     </span>
  //   ),

  //   "/bazaar": (
  //     <span className="text-black ml-1 text-[20px] font-bold leading-[100%]">
  //       Bazaar
  //     </span>
  //   ),

  //   "/growth/started-program": (
  //     <Link
  //       to={-1}
  //       className="bg-[#FFFFFF1A] px-2 py-1 rounded-full left-2 hidden md:inline-flex items-center "
  //     >
  //       <DownArrow className="text-black rotate-90" size="w-5 h-5" />
  //       <span className="text-black ml-1 text-[20px] font-medium leading-[100%]">
  //         {state?.program?.title || Growth}
  //       </span>
  //     </Link>
  //   ),

  //   "/growth/program-overview": (
  //     <Link
  //       to={-1}
  //       className="bg-[#FFFFFF1A] px-2 py-1 rounded-full left-2 hidden md:inline-flex items-center "
  //     >
  //       <DownArrow className="text-black rotate-90" size="w-5 h-5" />
  //       <span className="text-black ml-1 text-[20px] font-medium leading-[100%]">
  //         {/* {state?.program?.title || Growth} */}
  //         {state?.program?.title}
  //       </span>
  //     </Link>
  //   ),

  // "/connext": (
  //   <div className="w-full">
  //     <div className=" md:hidden text-left">
  //       <div className="text-[20px] leading-[20px] text-[#141414] font-normal">
  //         Welcome <span className="hidden lg:inline">to QL One,</span>{" "}
  //         <span className="font-semibold capitalize">{c_user?.fname}</span>
  //       </div>
  //     </div>
  //     <div className="flex items-center ml-3">
  //       <div className="border border-[#E0E0E0] h-[45px] p-4 hidden md:flex items-center  rounded-xl w-[80%] ">
  //         <img
  //           src={searchIcon}
  //           alt="search icon"
  //           className="object-contain w-5 h-5 mr-3"
  //         />
  //         <input
  //           placeholder="Search by name, state, city, nature of business, industry and sub industry"
  //           type="text"
  //           value={searchQuery} // Bind to the searchQuery prop
  //           onChange={handleSearchChange} // Use the handler passed from the parent
  //           className="w-full text-[12px] md:text-[14px] outline-none bg-transparent leading-[24px] font-normal"
  //         />
  //       </div>
  //     </div>
  //   </div>
  //   ),
  // };

  const handleOpenModal = () => {
    openModal("My Modal Title", <LogoutPopup closeModal={closeModal} />, {
      size: "w-[400px]",
      mode: "modal",
      header: false,
    });
  };

  const profcorn = false;

   const handleprofcornModal = () => {
    openModal("My Modal Title", <WelcomeProficorn closeModal={closeModal} />, {
      size: " w-full m-4 md:w-[600px] lg:w-[892px] !rounded-3xl",
      mode: "modal",
      header: false,
      roudedeCorners: true,
      handleClickOutside: false,
    });
  };
  return (
    <>
      <nav className=" w-full  bg-white py-3  px-2   border-b">
        <div className="flex justify-between items-center  max-w-[1440px] mx-auto lg:pl-[220px] xl:pl-[255px]  ">
          {getRouteContent(
            currentPath,
            state,
            c_user,
            searchQuery,
            handleSearchChange,
            setSearchQuery,
            setSearchInput
          )}

          {/* For lapTop */}

          <div
            className={`relative space-x-4 hidden md:flex justify-center items-center pr-3 shrink-0 ${
              blur ? "opacity-0" : ""
            }`}
          >
            <div
              onClick={() => navigate("/chat")}
              className={cx(
                "p-2 rounded-full inline-flex justify-center items-center cursor-pointer gap-1 h-[40px] xl:h-[48px] w-[40px] xl:w-[48px]",
                {
                  "bg-[#000]": currentPath === "/chat",
                  "bg-[#F5F5F5]": currentPath !== "/chat",
                }
              )}
            >
              <div className="relative">
                <ChatIcon isActive={currentPath === "/chat"} />
                {stateUnreadCount > 0 && (
                  <div className="absolute -top-3 -right-2 flex items-center justify-center min-w-[20px] h-[20px] p-1 text-[10px] bg-[#EB4143] text-white rounded-full">
                    {stateUnreadCount > 99 ? "99+" : stateUnreadCount}
                  </div>
                )}
              </div>
            </div>

            {/* Notifications */}
            <AllNotification {...{ NotificationModal, setNotificationModal }} />

            {/* User Profile */}

            <div className="relative z-50" ref={dropdownRef}>
              <div className="relative hidden md:flex justify-center items-center ">
                <div
                 
                  className="bg-[#F5F5F5] py-1 px-1 rounded-full inline-flex justify-center items-center cursor-pointer gap-1 h-[40px] xl:h-[48px]"
                >
                  <div
                   onClick={(e) => {
                    e.stopPropagation();
                    if (profcorn) {
                      handleprofcornModal();
                    } else {
                      setIsDropdownOpen(!isDropdownOpen);   
                    }
                  }}
                    className={`w-[32.5px] h-[32.5px] p-[0.5px] rounded-full shrink-0 flex justify-center items-center ${
                      profcorn ? "border border-dashed border-[#154D2A] gap-[0.5px]" : ""
                    }`}
                  >
                    {c_user?.profile_url ? (
                      <img
                        src={c_user?.profile_url}
                        alt="profile"
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <div className="bg-[#FFD763] w-full h-full rounded-full flex justify-center items-center text-[#141414] text-[13px] leading-[19px] font-semibold">
                        {c_user?.fname?.[0]?.toUpperCase()}
                        {c_user?.lname?.[0]?.toUpperCase()}
                      </div>
                    )}
                  </div>

                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsDropdownOpen(!isDropdownOpen);
                    }}
                    className=" h-full w-full flex justify-center items-center"
                  >
                    <DownArrow
                      size="w-[20px] h-[20px] mx-2"
                      color="text-[#141414]"
                      className={`transition-transform duration-300 ${
                        isDropdownOpen ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </div>
                </div>
                <div className="absolute top-full right-0 mt-2 w-40">
                  <Dropdown
                    items={dropdownItems}
                    isOpen={isDropdownOpen}
                    onClose={() => setIsDropdownOpen(false)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* for Mobile */}

          {blur ? (
            <div
              className="text-[#1C1C1C] font-medium text-sm cursor-pointer flex md:hidden "
              onClick={handleOpenModal}
            >
              <img src={logoutImg} alt="logoutIcon" />
            </div>
          ) : (
            <div
              className={`" flex md:hidden justify-center items-center space-x-3 mr-2" ${
                blur ? "opacity-0" : ""
              } `}
            >
              <div onClick={() => navigate("/chat")} className="cursor-pointer">
                <ChatIcon />
              </div>

              <div className="relative cursor-pointer">
                {/* <NotificationIcon /> */}
                {/* Notifications */}
                <AllNotification
                  {...{ NotificationModal, setNotificationModal }}
                  isMobile={true}
                />
              </div>
              <div
                onClick={() => navigate("/profile")}
                className="cursor-pointer shrink-0 "
              >
                {/* <ProfileIcon /> */}
                <div
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="bg-[#F5F5F5] py-1 px-1 rounded-full shrink-0 inline-flex justify-center items-center cursor-pointer gap-1 h-[40px] xl:h-[48px]"
                >
                  {c_user?.profile_url ? (
                    <img
                      src={c_user?.profile_url}
                      alt="profile"
                      className="bg-[#FFD763] ml-0.5 w-[32px] h-[32px] rounded-full"
                    />
                  ) : (
                    <div className="bg-[#FFD763] ml-0.5 w-[32px] h-[32px] rounded-full flex justify-center items-center text-[#141414] text-[13px] leading-[19px] font-semibold">
                      {c_user?.fname?.[0]?.toUpperCase()}
                      {c_user?.lname?.[0]?.toUpperCase()}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
      <RaiseTicket {...{ raiseTicket, setRaiseTicket }} />
    </>
  );
};

export default NavbarHome;

const Dropdown = ({ items, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-full mt-2 !z-50">
      <div
        className="bg-white border border-gray-300 rounded-lg shadow-lg overflow-hidden "
        // Prevent the click from closing the dropdown when clicked inside
      >
        <ul className="">
          {" "}
          {/* Adjust width as needed */}
          {items.map((item, index) => (
            <li
              key={index}
              className={cx(
                "flex items-center px-4 py-2.5 hover:bg-gray-100 cursor-pointer text-sm text-[#141414] gap-2 border-b",
                {
                  "border-b-0": index === items.length - 1,
                }
              )}
              onClick={() => {
                item.onClick();
                onClose();
              }}
            >
              <img
                src={item.icon}
                alt={`${item.label} icon`}
                className="w-6 h-6"
              />
              <span className="flex-1 text-[12px] text-left">{item.label}</span>{" "}
              {/* Ensure full text display */}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
