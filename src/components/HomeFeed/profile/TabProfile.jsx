import classNames from "classnames";
import React, { useEffect, useMemo, useState } from "react";
import Personal from "./Personal";
import Business from "./Business";
import Settingspage from "./Settingspage";
import SavePost from "./SavePost";
import MyProfilePost from "./MyProfilePost";
import { useLocation, useNavigate } from "react-router-dom";
import EventRegistrationsTabs from "components/eventRegistrations/EventRegistrationsTabs";
import { useDispatch, useSelector } from "react-redux";
import { fetchEvents } from "@feature/slice/eventsSlice";

const TabProfile = ({ user }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(-1);
  const { auth } = useSelector((state) => state.app);
  const dispatch = useDispatch()
  
 const tabs = useMemo(() => {
    const baseTabs = [
      { id: "personal", title: "Personal", content: <Personal user={user} /> },
      { id: "business", title: "Business", content: <Business /> },
      { id: "settings", title: "Settings", content: <Settingspage /> },
      { id: "post", title: "Post", content: <MyProfilePost /> },
      {
        id: "event-registrations",
        title: "Event Registrations",
        content: <EventRegistrationsTabs />,
      }
    ];
    // if (auth.user?.offline_events?.length > 0) {
    //   baseTabs.push({
    //     id: "event-registrations",
    //     title: "Event Registrations",
    //     content: <EventRegistrationsTabs />,
    //   });
    // }
    return baseTabs;
  }, [user]);

  // Sync activeTab with location.hash and tabs availability
  useEffect(() => {
    if (!tabs || tabs.length === 0) return;

    const hash = location.hash.replace("#", "");
    const index = tabs.findIndex((tab) => tab.id === hash);

    if (index !== -1) {
      setActiveTab(index);
    } else {
      // If no matching hash, default to first tab
      if (activeTab === -1) setActiveTab(0);
    }
  }, [location.hash, tabs, activeTab]);

  const handleTabClick = (index) => {
    setActiveTab(index);
    navigate(`#${tabs[index].id}`, { replace: true });
  };

  // Don't render tabs/UI until activeTab is set (tabs ready)
  if (activeTab === -1) {
    return <div>Loading...</div>;
  }

  return (
    <div className="tab-profile bg-white h-full rounded-t-lg">
      {/* Tab Titles */}
      <div className="tab-titles flex gap-4 border-b p-3 bg-[#FAFAFA] rounded-[16px]">
        <div className="bg-[#FFFFFF] rounded-[16px] w-full p-2 flex justify-start items-center overflow-x-scroll scrollbar-hide">
          {tabs.map((tab, index) => (
            <div
              key={index}
              onClick={() => handleTabClick(index)}
              className={classNames(
                "py-2 px-4 cursor-pointer text-[#B9B9B9] border-b-2 border-transparent text-[16px] leading-[20px] font-normal whitespace-nowrap ",
                {
                  "!text-[#141414] !font-bold !border-b-2 !border-[#F7CB57]":
                    activeTab === index,
                }
              )}
            >
              {tab.title}
            </div>
          ))}
        </div>
      </div>
      <div className="tab-content mt-4 text-left">
        <div>{tabs[activeTab]?.content}</div>
      </div>
    </div>
  );
};

export default TabProfile;

