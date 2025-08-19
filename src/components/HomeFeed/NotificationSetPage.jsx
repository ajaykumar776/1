import moment from "moment";
import React, { useEffect, useState, useCallback } from "react";
import notification from "../../assets/images/noNotification.svg";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchNotifications, markNotificationAsReadThunk, setPageConfig, updateNotification } from "@feature/slice/notificationSlice";
import cx from "classnames";
import growthIcon from "assets/icons/growthNotificationIcon.svg";

const NotificationSetPage = () => {
  const [loading, setLoading] = useState(false);

  // Redux state for notifications and pagination
  const { notifications,pageconfig: { page: currentPage, limit, totalPages }  , unreadCount } = useSelector(
    (state) => state.notifications
  );
  const { pageconfig } = useSelector((state) => state.notifications);


  console.log("currentPage", currentPage);
  console.log(totalPages,"totalPages");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Fetch notifications on initial load and when the current page changes
  useEffect(() => {
    dispatch(fetchNotifications({ page: currentPage, limit: 10 })).unwrap();
  }, [dispatch, currentPage]);

  // Handle pagination: Load more notifications when the user clicks "View More"
  const handleViewMore = async() => {
    if (currentPage < totalPages) {
      dispatch(setPageConfig({ page: pageconfig.page + 1 }));  // Update current page in Redux
      setLoading(true);
      await dispatch(fetchNotifications()).unwrap();
      setLoading(false);  // Fetch more notifications
    }
  };

  // Format the relative time for notifications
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


  const handleUpdateNotification = (notificationId) => {
    
  };


  // Handle the notification click to mark as read and navigate to relevant page
  const handleNotificationClick = async (notification) => {
    
    try {

      if(notification?.status !== 'read'){
         await dispatch(markNotificationAsReadThunk(notification._id)); // Mark as read in Redux
        const updatedNotification = {
          _id: notification?._id,  // Match the notification ID
          status: 'read',  // Example update: Mark as read
        };
        dispatch(updateNotification(updatedNotification));  // Dispatch the update
      }
     

      const { notification_type, event_type } = notification;

      // Handle navigation based on notification type
      if (notification_type === "POST" || notification_type === "post") {
        navigate("/home");
      } else if (notification_type === "growth") {
        if (event_type === "New_Resource_Assigned") {
          navigate("/growth#my-resources");
        } else if (event_type === "New_Program_Assigned") {
          navigate("/growth#my-programs");
        } else {
          navigate("/growth");
        }
      } else if (notification_type === "BAZAAR") {
        if (event_type === "Created_New_Bazaar_Service") {
          navigate("/bazaar/buyer-Service");
        } else {
          navigate("/bazaar");
        }
      } else if (notification_type === "Connext") {
        if (event_type === "Connection_Request_Sent") {
          navigate("/connext#requests");
        } else {
          navigate("/connext#connections");
        }
      }
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  // When no notifications are available
  const NoNotification = () => {
    return (
      <div className="flex justify-center flex-col max-w-[300px] mx-auto items-center h-[30vh]">
        <img src={notification} alt="No notifications" className="object-contain" />
        <p className="text-[#A4A2A0] text-[14px] font-normal pt-10">
          No notifications at the moment
          <br />
          Check back later for new notifications
        </p>
      </div>
    );
  };

  return (
    <div className="bg-white p-4 shadow-lg min-h-[90vh] max-h-screen overflow-y-scroll text-center border border-[#EBEBEB] min-w-[300px] md:min-w-[400px] w-full">
      <h1 className="text-left text-[#111827] text-[18px] md:text-[24px] font-bold leading-[150%] ml-4">
        All Notifications
      </h1>
      <div className="bg-white">
        {loading && notifications.length === 0 ? (
          <div className="space-y-4 p-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-gray-200 h-14 rounded-md animate-pulse" />
            ))}
          </div>
        ) : notifications.length === 0 ? (
          <NoNotification />
        ) : (
          notifications.map((notification, i) => (
            <div
              key={`${notification._id}-${i}`}
              className="p-3 mt-4 flex justify-between items-center text-left border border-[#F1F2F4] rounded-xl w-[95%] overflow-hidden hover:bg-[#F1F2F4] mx-auto cursor-pointer"
              onClick={() => handleNotificationClick(notification)}
            >
              <div className="flex flex-1 justify-start items-center gap-x-4">
                <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 border flex justify-center items-center">
                  {notification.notification_type === "growth" ? (
                    <img
                      src={growthIcon}
                      alt="Notification_Image"
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : notification.sent_by_user?.profile_url ? (
                    <img
                      src={notification.sent_by_user.profile_url}
                      alt="Notification_Image"
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <div className="bg-[#F5F5F5] w-full h-full flex justify-center items-center">
                      <span className="text-black font-semibold">
                        {notification.sent_by_user?.fname?.charAt(0)?.toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>

                <div className="w-full">
                  <h2 className="text-[15px] md:text-[18px] leading-[100%] text-[#1C1C1C] font-semibold">
                    {notification.content?.title}
                  </h2>
                  <p className="text-[12px] md:text-[14px] leading-[130%] mt-2 text-[#687588] font-normal break-all line-clamp-1 overflow-hidden">
                    {notification.content?.body}
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex flex-col justify-end items-end">
                <span className="text-right text-[#A0AEC0] font-normal text-[12px]">
                  {formatRelativeTime(notification.createdAt)}
                </span>
                {notification.status === "sent" && (
                  <span className="w-2 h-2 rounded-full bg-[#FFDC5C] text-right mt-5 mr-3"></span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
      {notifications.length !== 0 && (
        <div
          className={cx(
            "text-center mt-4 text-blue-700 text-[14px] font-semibold",
            {
              "cursor-pointer": currentPage < totalPages,
              hidden: currentPage >= totalPages,
            }
          )}
          onClick={handleViewMore}
        >
          {loading ? "Loading..." : currentPage < totalPages ? "View More" : ""}
        </div>
      )}
    </div>
  );
};

export default NotificationSetPage;
