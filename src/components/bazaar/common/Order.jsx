import React, { useEffect, useState, useCallback } from "react";
import searchIcon from "assets/icons/searchIcon.svg";
import AskedBg from "assets/images/bazaar/AskedBg.png";
import bgBuyer from "assets/images/bazaar/bgBuyer.png";
import noOrders from "assets/images/bazaar/noOrders.svg";
 import onsellerOrder from 'assets/images/bazaar/nosellerOrder.svg'
import {
  checkBuyerPendingOrder,
  getSellerOrders,
  updateOrderStatus,
} from "services/bazaarApi";
import OrderCard from "./OrderCard";
import NextstepDeal from "./NextstepDeal";
import { formatRelativeTime } from "utils/helper";
import { useToast } from "components/shared/ToastManager";
import crossIcon from "assets/icons/cancelIcon.svg";
import Service from "../buyer/Service";

const defaultTabs = {
  buyer: [
    { label: "In Progress", status: "in_progress" },
    { label: "History", status: "completed" },
  ],
  seller: ["In Progress", "History"],
};

const Orders = ({ type = "buyer" }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [dealModal, setDealmodel] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const showToast = useToast();

  const isBuyer = type === "buyer";
  const tabs = isBuyer ? defaultTabs.buyer : defaultTabs.seller;
  const limit = 10;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appointmentData, setAppointmentData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await checkBuyerPendingOrder();
        setAppointmentData(res.response.data);

        if (res?.response?.data) {
          setIsModalOpen(true);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const formatOrderData = (data) => {
    console.log(data[0]?.seller._id, "data in order card");

    return data.map((order) => ({
      service: order.service,
      id: order._id,
      title: order.service.title,
      name:
        type === "buyer"
          ? `${order.seller?.fname || ""} ${order.seller?.lname || ""}`
          : `${order.buyer?.fname || ""} ${order.buyer?.lname || ""}`,
      date: order.updatedAt ? formatRelativeTime(order.updatedAt) : "NA",
      status: order.orderStatus,
      type: type,
      profile_url:
        type === "buyer"
          ? order?.seller?.profile_url
          : order?.buyer?.profile_url,

          user_id:
        type === "buyer" ? order?.seller?._id : order?.buyer?._id,
    


      steps: [
        {
          label: "Appointment",
          dateTime: order?.statusHistory[0]?.dateTime
            ? formatRelativeTime(order?.statusHistory[0]?.dateTime)
            : "NA",
          status:
            order?.statusHistory[0]?.status === "appointment"
              ? "completed"
              : "active",
        },
        {
          label:
            order?.statusHistory[1]?.status === "in_progress"
              ? "In Progress"
              : "In Progress",
          dateTime: order?.statusHistory[1]?.dateTime
            ? formatRelativeTime(order?.statusHistory[1]?.dateTime)
            : "NA",
          status:
            // order?.statusHistory[1]?.status === ""
            //   ? "completed"
            //   : "inactive",
            order?.statusHistory[1]?.status === "in_progress"
              ? "completed"
              : order?.statusHistory[1]?.status === "cancelled"
              ? "cancelled"
              : "inactive",
        },
        {
          label: "Deal Closed",
          dateTime: order?.statusHistory[2]?.dateTime
            ? formatRelativeTime(order?.statusHistory[2]?.dateTime)
            : "NA",
          status:
            order?.statusHistory[2]?.status === "completed"
              ? "completed"
              : order?.statusHistory[2]?.status === "cancelled"
              ? "cancelled"
              : "inactive",
        },
      ],
    }));
  };

  const fetchOrders = useCallback(
    async (isLoadMore = false, currentPage = page) => {
      setLoading(true);
      try {
        const status = isBuyer
          ? tabs[activeTab].status
          : activeTab === 0
          ? "in_progress"
          : "completed";

        const params = {
          type,
          page: currentPage,
          limit,
          status,
          ...(searchText.trim() && { searchText: searchText.trim() }),
        };

        const data = await getSellerOrders(params);
        const newOrders = formatOrderData(data.response.orders || []);

        setOrders((prev) => (isLoadMore ? [...prev, ...newOrders] : newOrders));
        setHasMore(newOrders.length === limit);
      } catch (err) {
        console.error("Failed to fetch orders", err);
      } finally {
        setLoading(false);
      }
    },
    [activeTab, searchText, type, tabs, page, isBuyer]
  );

  useEffect(() => {
    setPage(1);
    fetchOrders(false, 1);
  }, [activeTab, searchText]);
  useEffect(() => {
    if (page > 1) {
      fetchOrders(true);
    }
  }, [dealModal]);

  const handleViewMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchOrders(true, nextPage);
  };

  const clearSearch = () => setSearchText("");

 const NoDataFound = ({ type = "buyer" }) => {
  const isBuyer = type === "buyer";

  const imageSrc = isBuyer ? noOrders : onsellerOrder;
  const description = isBuyer
    ? "Once a seller has accepted your order, it will appear here"
    : "Once a buyer has booked your service with you, it will appear here";

  return (
    <div className="text-center mt-10">
      <img
        src={imageSrc}
        alt="No Orders"
        className="w-[250px] h-[250px] mx-auto"
      />
      <h2 className="text-base md:text-xl font-medium">No orders yet</h2>
      <p className="text-[#8F8F8F] text-base md:text- mt-3">{description}</p>
    </div>
  );
};

  const OrderCardSkeleton = () => {
    return (
      <div className="border border-gray-200 rounded-xl mt-5 overflow-hidden animate-pulse">
        {/* Status on mobile */}
        <div className="block md:hidden bg-gray-200 h-8 w-32 p-2"></div>

        {/* Main section */}
        <div className="flex justify-between items-start p-4">
          <div className="flex gap-5 w-full">
            <div className="w-[120px] sm:w-[184px] h-[100px] bg-gray-300 rounded-lg" />

            <div className="flex flex-col justify-between flex-1 gap-2">
              <div className="h-4 bg-gray-300 rounded w-3/4" />
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-gray-300 rounded-full" />
                <div className="h-3 bg-gray-300 rounded w-1/3" />
              </div>
              <div className="h-3 bg-gray-300 rounded w-1/2" />
            </div>
          </div>

          {/* Status badge desktop */}
          <div className="hidden md:block">
            <div className="h-8 w-24 bg-gray-200 rounded-lg" />
          </div>
        </div>

        {/* Bottom bar with stepper */}
        <div className="bg-gray-100 p-4 flex justify-between items-center">
          <div className="flex gap-4 w-full max-w-[400px]">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex flex-col items-center space-y-2 flex-1"
              >
                <div className="w-5 h-5 bg-gray-300 rounded-full" />
                <div className="h-2 w-3/4 bg-gray-300 rounded" />
              </div>
            ))}
          </div>
          <div className="hidden md:block">
            <div className="bg-gray-300 px-6 py-2 rounded-lg w-[150px]" />
          </div>
        </div>
      </div>
    );
  };

  const handleActionClick = async (id) => {
    try {
      const updatedOrders = await updateOrderStatus({
        type: type,
        order_id: id,
      });
      if (updatedOrders.status) {
        showToast(`Order updated successfully.`, "success");
        fetchOrders(false, 1);
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
      showToast("Failed to submit feedback. Please try again.", "error");
    }
  };

  return (
    <>
      {isModalOpen && type === "buyer" && (
        <NextstepDeal
          isopen={true}
          data={appointmentData}
          onClose={() => setIsModalOpen(false)}
          onSuccess={() => {
            setPage(1);
            fetchOrders(false, 1);
          }}
        />
      )}

      <div className="relative pb-10 bg-white max-w-[1220px] mx-auto">
        <div className="absolute top-0 left-0 h-[130px] md:h-[180px] w-full">
          <img
            src={type === "buyer" ? AskedBg : bgBuyer}
            alt="Header"
            className="w-full h-full object-left-top"
          />
        </div>
        <div className="relative pt-5">
          <div className="max-w-[624px] mx-auto space-y-3">
            <div className="py-5">
              <h1 className="text-xl md:text-2xl font-semibold">
                Find your orders here
              </h1>
              <p className="hidden md:block text-gray-500 text-sm mt-2">
                Find the Best Services from the Best Sellers for your business
              </p>
            </div>

            <div className="bg-white rounded-full p-2 flex w-[95%] mx-auto items-center border border-gray-300 h-[45px] md:h-[52px] relative">
              <input
                type="text"
                placeholder="Search orders by user name or service name"
                className="text-sm w-full outline-none pl-4"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              {searchText ? (
                <img
                  src={crossIcon}
                  alt="clearsearch"
                  className="cursor-pointer"
                  onClick={clearSearch}
                />
              ) : (
                <div className="md:bg-[#EF9A19] rounded-full p-2 flex items-center justify-center cursor-pointer">
                  <img
                    src={searchIcon}
                    alt="search"
                    className="w-5 h-5 object-contain"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="mx-3 text-left mt-6">
            <div className="flex gap-3">
              {tabs.map((tab, i) => (
                <button
                  key={i}
                  className={`px-4 py-2 border cursor-pointer rounded-lg shadow-sm text-sm ${
                    activeTab === i
                      ? "bg-black text-white"
                      : "text-gray-600 border-gray-300"
                  }`}
                  onClick={() => setActiveTab(i)}
                >
                  {isBuyer ? tab.label : tab}
                </button>
              ))}
            </div>

            <div className="mt-6">
              {loading ? (
                <>
                  {[...Array(2)].map((_, index) => (
                    <OrderCardSkeleton key={index} />
                  ))}
                </>
              ) : orders.length > 0 ? (
                <>
                  {orders.map((order) => (
                    <OrderCard
                      key={order.id}
                      {...order}
                      onActionClick={() => handleActionClick(order.id)}
                    />
                  ))}
                  {hasMore && (
                    <div className="text-center mt-4">
                      <button
                        className="bg-black text-white px-4 py-2 rounded"
                        onClick={handleViewMore}
                        disabled={!hasMore || loading}
                      >
                        View More
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <NoDataFound  type={type} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Orders;
