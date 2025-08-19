// ✅ 100% Functional Version Matching HomePage Scroll Behavior

import React, { useState, useEffect, useRef } from "react";
import cx from "classnames";
import ProfileCard from "./ProfileCard";
import RequestTab from "./RequestTab";
import { getAllUsers, getConnectedUsers } from "services/connextApi";
import AppointmentsTabs from "./AppointmentsTabs";
import { useNavigate, useLocation } from "react-router-dom";
import notYet from "../../assets/images/notYet.svg";
import ViewMoreOnVisible from "components/shared/ViewMoreOnVisible";

const ConnextTab = ({ setSidebarTab, search_data, state, natureBusiness, industry, sub_industry, proficorn = false }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [sub_tab, setSubTab] = useState("requests");


  const [allUsers, setAllUsers] = useState([]);
  const [connectedUsers, setConnectedUsers] = useState([]);

  const allUsersRef = useRef({ page: 1, totalPages: 1, loading: false });
  const connectedUsersRef = useRef({ page: 1, totalPages: 1, loading: false });

  const limit = 10;

  const location = useLocation();
  const navigate = useNavigate();

 useEffect(() => {
    const hash = location.hash.replace("#", "");
    const newActiveTab = tabs.findIndex((tab) => tab.id === hash);
    if (newActiveTab !== -1) {
      setActiveTab(newActiveTab);
    } else {
      setActiveTab(0); // Default tab
    }
  }, [location.hash]);

  useEffect(() => {
    if (
      location.pathname === "/connext" &&
      !location.hash &&
      !search_data?.name &&
      !search_data?.location &&
      !search_data?.nature_of_business &&
      !search_data?.industry
    ) {
      handleTabChange(0);
    }
  }, [location.pathname, location.hash, search_data,state, natureBusiness, industry, sub_industry, proficorn]);

  useEffect(() => {
    if (activeTab === 0) fetchAllUsers(1, true);
  }, [search_data, state, natureBusiness, industry, sub_industry, proficorn, activeTab]);

  const fetchAllUsers = async (page = 1, reset = false) => {
    const ref = allUsersRef.current;
    if (ref.loading || (ref.totalPages && page > ref.totalPages)) return;
    ref.loading = true;

    const params = {
      ...(search_data && { name: search_data }),
      ...(state.length && { location: state }),
      ...(natureBusiness.length && { nature_of_business: natureBusiness }),
      ...(industry.length && { industry }),
      ...(sub_industry.length && { sub_industry }),
    };

    try {
      const res = await getAllUsers({ page, limit:20, ...params, isProficorn : proficorn });
      const users = res?.response?.users || [];
      const total = res?.response?.total || 0;
      ref.totalPages = Math.ceil(total / limit);
      ref.page = page;
      ref.limit = limit
      ref.loading = false
      setAllUsers(prev => reset ? users : [...prev, ...users]);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      ref.loading = false;
    }
  };

  // const fetchConnectedUsers = async (page = 1, reset = false) => {
  //   const ref = connectedUsersRef.current;
  //   if (ref.loading) return;
  //   if (ref.totalPages !== 0 && page > ref.totalPages) return;

  //   try {
  //     const res = await getConnectedUsers({ page, limit:20, isProficorn : proficorn });
  //     const users = res?.response?.users || [];
  //     const total = res?.response?.total || 0;
  //     ref.totalPages = Math.ceil(total / limit);
  //     ref.page = page;

  //     setConnectedUsers(prev => reset ? users : [...prev, ...users]);
  //   } catch (err) {
  //     console.error("Error fetching connections:", err);
  //   } finally {
  //     ref.loading = false;
  //   }
  // };

  const fetchConnectedUsers = async (page = 1, reset = false) => {
  const ref = connectedUsersRef.current;

  if (ref.loading) return;
  if (ref.totalPages !== 0 && page > ref.totalPages) return;

  ref.loading = true;

  try {
    const res = await getConnectedUsers({ page, limit: 20, isProficorn: proficorn });
    const users = res?.response?.users || [];
    const total = res?.response?.total || 0;

    ref.totalPages = Math.ceil(total / limit);
    ref.page = page;

    setConnectedUsers(prev => (reset ? users : [...prev, ...users]));
  } catch (err) {
    console.error("Error fetching connections:", err);
  } finally {
    ref.loading = false;
  }
};


  // const handleTabChange = (index) => {
  //   console.log("index", index);
  //   setActiveTab(index);

  //   if (index === 0) {
  //     // console.log("index from handleTabChange  ", index);
  //     fetchAllUsers(1, true);
  //   }
  //   if (index === 1) fetchConnectedUsers(1, true);

  //   setSidebarTab?.(index);
  //   navigate(`#${tabs[index].id}`, { replace: true });
  // };

  const handleTabChange = (index) => {
  // console.log("index", index);
    setActiveTab(index);

    if (index === 0) {
      allUsersRef.current = { page: 1, totalPages: 1, loading: false };
      fetchAllUsers(1, true);
    }

    if (index === 1) {
      connectedUsersRef.current = { page: 1, totalPages: 1, loading: false };
      fetchConnectedUsers(1, true);
    }

    setSidebarTab?.(index);
    navigate(`#${tabs[index].id}`, { replace: true });
  };


  const NoEmptyState = () => (
    <div className="py-10 text-center">
      <img src={notYet} alt="notYet" className="mx-auto mb-4" />
      <p className="text-[#141414] text-[18px] font-medium">No Search results</p>
      <p className="text-[#525252] text-[15px] w-[60%] mx-auto">
        Looks like this username does not exist, please look for another username
      </p>
    </div>
  );

  const tabs = [
    {
      id: "explore",
      name: "Explore",
      content: (
        <>
          {allUsersRef.current.loading ? (
            <SkeletonTab /> // Show skeleton loader while loading
          ) : allUsers.length > 0 ? (
            allUsers.map((profile, i) => <ProfileCard key={i} profile={profile} activeTab={activeTab} isProficorn={proficorn} />)
          ) : (
            <NoEmptyState />
          )}
          {allUsersRef.current.page < allUsersRef.current.totalPages && (
            <ViewMoreOnVisible
              elementID="ConnectionsMainContent"
              callBack={() => fetchAllUsers(allUsersRef.current.page + 1)}
            />
          )}
        </>
      ),
    },
    {
      id: "connections",
      name: "Connections",
      content: (
        <>
          {connectedUsersRef.current.loading ? (
            <SkeletonTab /> // Show skeleton loader while loading
          ) : connectedUsers.length > 0 ? (
            connectedUsers.map((profile, i) => <ProfileCard key={i} profile={profile} activeTab={activeTab} isProficorn={proficorn} />)
          ) : (
            <NoEmptyState />
          )}

          {connectedUsersRef.current.page < connectedUsersRef.current.totalPages && (
            <ViewMoreOnVisible
              elementID="ConnectionsMainContent"
              callBack={() => fetchConnectedUsers(connectedUsersRef.current.page + 1)}
            />
          )}
        </>
      ),
    },
    {
      id: "requests",
      name: "Requests",
      content: <RequestTab activeTab={activeTab} proficorn={proficorn}  />,
    }
  ];
  if(!proficorn){
    tabs.push(
      {
        id: "appointments",
        name: "Appointments",
        content: <AppointmentsTabs setTab={sub_tab} />,
      }
    )
  }

  return (
    <div className="bg-[#fff] rounded-[8px] p-[16px] scrollbar-hide">
      {!search_data && (
        <div className="bg-[#F5F5F5] rounded-[16px] w-full p-2 flex overflow-x-scroll">
          {tabs.map((tab, i) => (
            <div
              key={i}
              onClick={() => handleTabChange(i)}
              className={cx(
                "py-2 px-4 cursor-pointer text-[#B9B9B9] border-b-2 border-transparent text-[16px]",
                {
                  "!text-[#141414] font-bold !border-[#F7CB57]": activeTab === i,
                }
              )}
            >
              {tab.name}
            </div>
          ))}
        </div>
      )}

      <div className="tab-content mt-4 text-left" id="ConnectionsMainContent">
        {allUsersRef?.loading ? "loading.." : tabs[activeTab].content}
      </div>
    </div>
  );
};

const SkeletonTab = () => (
  <div className="space-y-4 p-4">
    {[...Array(7)].map((_, i) => (
      <div key={i} className="bg-gray-200 h-14 rounded-md animate-pulse" />
    ))}
  </div>
);

export default ConnextTab;
