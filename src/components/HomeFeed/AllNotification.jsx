import { NotificationIcon } from "assets/homeIcons/iconSetup";
import cx from "classnames";
import moment from "moment";
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import notificationImage from "../../assets/images/noNotification.svg";
import { socket } from "utils/sockets/socket";
import { NOTIFICATION_EVENT } from "utils/sockets/event";
import { useDispatch, useSelector } from "react-redux";
import { markNotificationAsReadThunk, setUnreadCount } from "@feature/slice/notificationSlice";

const AllNotification = ({ NotificationModal, setNotificationModal, isMobile = false }) => {
  const [notifications, setNotifications] = useState([]);
  const { notifications: stateNotifications, unreadCount: stateUnreadCount } = useSelector(
    (state) => state.notifications
  );
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const dropdownRef = useRef(null);

  // Sync Redux state with component state
  useEffect(() => {
    setNotifications(stateNotifications);
  }, [stateNotifications]);

  // Outside click to close modal
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setNotificationModal(false);
      }
    };

    if (NotificationModal) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [NotificationModal]);

  // Socket listener to add new notifications in real-time
  useEffect(() => {
    const handleNewNotification = (incomingNotification) => {
      setNotifications((prev) => {
        if (prev.some((n) => n._id === incomingNotification._id)) return prev;
        return [incomingNotification, ...prev];
      });
      dispatch(setUnreadCount(stateUnreadCount + 1));
    };

    socket.on(NOTIFICATION_EVENT.NEW_NOTIFICATION, handleNewNotification);

    return () => {
      socket.off(NOTIFICATION_EVENT.NEW_NOTIFICATION, handleNewNotification);
    };
  }, [stateUnreadCount, dispatch]);

  // Format the relative time of the notification
  const formatRelativeTime = (dateTime) => {
    const now = moment();
    const notificationTime = moment(dateTime);
    if (notificationTime.isSame(now, "day")) {
      return notificationTime.fromNow();
    } else if (notificationTime.isSame(now.subtract(1, "days"), "day")) {
      return "Yesterday";
    } else {
      return notificationTime.format("Do MMM YYYY");
    }
  };

  // Handle notification click to mark as read and navigate
  const handleNavigation = (notification) => {
    dispatch(markNotificationAsReadThunk(notification._id));  // Mark the notification as read

    const notificationType = notification?.notification_type;
    const event_type = notification?.event_type;

    if (notificationType === "POST" || notificationType === "post") {
      navigate("/home");
    } else if (notificationType === "growth") {
      if (event_type === "New_Resource_Assigned") {
        navigate("/growth#my-resources");
      } else if (event_type === "New_Program_Assigned") {
        navigate("/growth#my-programs");
      } else {
        navigate("/growth");
      }
    } else if (notificationType === "BAZAAR") {
      if (event_type === "Created_New_Bazaar_Service") {
        navigate("/bazaar/buyer-Service");
      } else {
        navigate("/bazaar");
      }
    } else if (notificationType === "Connext") {
      if (event_type === "Connection_Request_Sent") {
        navigate("/connext#requests");
      } else {
        navigate("/connext#connections");
      }
    }

    setNotificationModal(false);
  };

  // Handle the action to navigate to all notifications page
  const handleNavigateToAll = () => {
    setNotificationModal(false);
    navigate("/notification");
  };

  return (
    <div ref={dropdownRef} onMouseDown={(e) => e.stopPropagation()}>
      <div
        onClick={(e) => {
          e.stopPropagation();
          setNotificationModal((prev) => !prev);
        }}
        className={cx("relative md:bg-[#F5F5F5] py-1 px-3 rounded-full inline-flex justify-center items-center cursor-pointer gap-1 h-[40px] xl:h-[48px] w-[40px] xl:w-[48px] bg-transparent", {
          "!bg-black text-white": NotificationModal,
        })}
      >
        <div className="relative">
          <NotificationIcon isActive={NotificationModal} />
          {stateUnreadCount > 0 && (
            <div className="absolute -top-3 -right-2 flex items-center justify-center min-w-[20px] h-[20px] p-1 text-[10px] bg-[#EB4143] text-white rounded-full">
              {stateUnreadCount > 99 ? "99+" : stateUnreadCount}
            </div>
          )}
        </div>
      </div>

      <div
        className={cx("absolute top-16 -right-[58px]  sm:-right-3 md:right-0 !z-50 transform transition-all duration-500 ease-in-out scale-y-0 opacity-0 origin-top", {
          "scale-y-100 opacity-100": NotificationModal,
        })}
      >
        <div className="bg-white rounded-xl p-4 shadow-lg text-center border border-[#EBEBEB] w-[310px] md:w-[400px]">
          <h1 className="text-left text-[#1C1C1C] font-bold leading-[150%]">
            Notifications
          </h1>
          <div>
            {notifications?.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-40">
                <img src={notificationImage} alt="No notifications" className="w-24" />
                <p className="text-gray-500 text-sm mt-4 text-center">
                  No notifications at the moment. Check back later.
                </p>
              </div>
            ) : (
              notifications?.slice(0, 4)?.map((notification) => (
                <div
                  key={notification?._id}
                  className="p-3 flex justify-between items-start my-2 hover:bg-gray-200 cursor-pointer hover:rounded-lg text-left border-b"
                  onClick={() => handleNavigation(notification)}
                >
                  <div className="flex justify-start items-center gap-x-4">
                    <div className="w-9 h-9 overflow-hidden rounded-full shrink-0">
                      {notification?.sent_by_user?.profile_url ? (
                        <img
                          src={notification.sent_by_user.profile_url}
                          alt="User Profile"
                          className="object-cover w-full h-full rounded-full"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-gray-200 flex justify-center items-center">
                          <span className="text-black font-semibold">
                            {notification?.sent_by_user?.fname?.charAt(0)?.toUpperCase()}
                          </span>
                        </div>
                      )}
                    </div>
                    <div>
                      <h2
                        className="text-[12px] leading-[100%] line-clamp-1 text-[#1C1C1C] font-semibold "
                        style={{ wordBreak: "break-word" }}
                      >
                        {notification?.content?.title}
                      </h2>
                      <p
                        style={{ wordBreak: "break-word" }}
                        className="text-[12px] leading-[130%] mt-2 text-[#687588] font-normal break-all line-clamp-1"
                      >
                        {notification?.content?.body}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 flex flex-col justify-end items-end">
                    <span className="text-right text-[#A0AEC0] font-normal text-[12px]">
                      {formatRelativeTime(notification?.createdAt)}
                    </span>
                    {notification.status === "sent" && (
                      <span className="w-2 h-2 rounded-full bg-[#FFDC5C] text-right mt-5 mr-3"></span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
          <div
            onClick={handleNavigateToAll}
            className="bg-[#141414] cursor-pointer text-white text-[14px] rounded-lg py-2"
          >
            Go to All notification
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllNotification;
