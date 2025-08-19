import React, { useEffect, useState } from "react";
import DownArrow from "assets/IconComponents/DownArrow";
import serviceList from "assets/icons/serviceList.svg";
import videIcon from "assets/icons/videoIcon.svg";
import closeDealIcon from "assets/icons/closedeal.svg";
import orderIcon from "assets/icons/orderIcon.svg";
import closeIcon from "assets/icons/cancelIcon.svg";
import { useSelector } from "react-redux";
import { getSellerDashboard } from "services/bazaarApi";
import ServiceTable from "./ServiceTable";

const MyServices = () => {
  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);

  const [sellerService, setSellerService] = useState({});
  const [refreshDashboard, setRefreshDashboard] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const response = await getSellerDashboard();
        setSellerService(response?.response?.data || {});
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchDashboardData();
  }, [refreshDashboard]);

  const handleRefresh = () => {
    setRefreshDashboard((prev) => !prev); // Toggle to force re-fetch
  };

  const stats = [
    { title: "Total Active Services", count: sellerService?.totalServices, bgColor: "bg-[#FFE9F3]", icon: serviceList },
    // { title: "Total Enquiries", count: sellerService?.totalInquiries, bgColor: "bg-[#EBF8FE]", icon: messageIcon },
    { title: "Total Appointments", count: sellerService?.totalAppointments, bgColor: "bg-[#F2EEFF]", icon: videIcon },
    { title: "Total Deals Closed", count: sellerService?.totalOrdersClosed, bgColor: "bg-[#ECF8F2]", icon: closeDealIcon },
    { title: "Active Orders", count: sellerService?.totalOrdersActive, bgColor: "bg-[#FFEEC6]", icon: orderIcon },
    { title: "Cancelled Orders", count: sellerService?.totalOrdersCancelled, bgColor: "bg-[#FFE4E4]", icon: closeIcon },
  ];

  return (
    <div className="bg-[#F5F5F5] min-h-screen max-w-[1220px] overflow-y-scroll mx-auto">
      <div className="py-2">
        <div className="bg-white max-w-[1130px] mx-5 md:mx-auto mt-5 rounded-2xl border border-[#EAEAEA] shadow-md">
          <div className="border-b border-[#EAEAEA] flex justify-between items-center px-4 md:px-10 py-4">
            <h2 className="text-[#000] text-base md:text-[20px] font-semibold">Overview</h2>
            <div className="hidden md:flex items-center gap-3 border border-[#EAEAEA] py-1 px-3 rounded-lg">
              <span>Weekly</span>
              <DownArrow className="text-[#E0E0E0]" />
            </div>
          </div>

          <div className="py-5 md:py-10 grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 px-4 md:px-10">
            {(loading)
              ? Array.from({ length: 6 }).map((_, idx) => <StatsCardSkeleton key={idx} />)
              : stats.map((item, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl p-5 flex flex-col md:flex-row items-center md:items-start gap-4 shadow-sm ${item.bgColor}`}
                >
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="bg-white p-3 rounded-full w-[50px] h-[50px]"
                  />
                  <div className="md:text-left space-y-2">
                    <h2 className="text-[14px] font-medium text-[#3D3D3D]">{item.title}</h2>
                    <h1 className="text-[24px] md:text-[32px] font-semibold">
                      {item.count ?? 0}
                    </h1>
                  </div>
                </div>
              ))}
          </div>
        </div>
        <ServiceTable actioHandler={handleRefresh} />
      </div>
    </div>
  );
};

export default MyServices;
const StatsCardSkeleton = () => {
  return (
    <div className="rounded-xl p-5 flex flex-col md:flex-row items-center md:items-start gap-4 shadow-sm bg-gray-100 animate-pulse">
      <div className="bg-white p-3 rounded-full w-[50px] h-[50px]" />
      <div className="space-y-2 w-full">
        <div className="h-4 w-2/3 bg-gray-300 rounded" />
        <div className="h-6 w-1/2 bg-gray-300 rounded" />
      </div>
    </div>
  );
};
