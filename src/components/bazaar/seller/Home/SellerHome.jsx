import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import classNames from "classnames";
import TipsAdd from "./TipsAdd";
import EditIcon from "assets/IconComponents/eidtIcon";
import {
  getAllServicesBySellerType,
  getSellerOrders,
  getUpcomingAppointment,
} from "services/bazaarApi";
import { UpcomingAppointment } from "./UpcomingAppointment";
import { ActiveOrder } from "./ActiveOrder";
import BecomeSeller from "components/bazaar/seller/BecomeSeller";
import AskedQuestions from "components/bazaar/buyer/Home/AskedQuestions";
import BazaarComWork from "components/bazaar/common/BazaarComWork";
import emptyimg from "assets/images/bazaar/emptyImg.svg";

const faqData = [
  {
    question: " What is the role of a Seller on the Bazaar feature?",
    answer:
      "A Seller is a service provider showcasing their services on the platform for potential Buyers.",
  },
  {
    question: "How can I register my services on the platform as a Seller?",
    answer:
      "Sellers can register and showcase their services by creating a profile on the platform, providing details about the services they offer.",
  },
  {
    question:
      "What steps should Sellers take to optimize their profile for visibility?",
    answer:
      "A Seller can enhance their profiles by providing detailed information about their services, including images, pricing, and any relevant certifications or reviews.",
  },
  {
    question: "Is there any cost associated with registering as a Seller?",
    answer: "No, there is no cost for registering as a Seller.",
  },
  {
    question: "Who is a Buyer on the Bazaar feature?",
    answer:
      "A Buyer is a user seeking services from sellers available on the platform.",
  },
  {
    question: "Can a Buyer and a Seller be the same user on the platform?",
    answer:
      "Yes, a user can act as both a Buyer and a Seller depending on the user's needs.",
  },
];

const SkeletonCard = ({ height = "h-[100px]" }) => (
  <div className="bg-white rounded-xl shadow p-4">
    <div className="flex justify-between items-center mb-4">
      <div className="h-5 bg-gray-200 rounded w-1/3" />
      <div className="h-4 bg-gray-300 rounded w-20" />
    </div>

    {[...Array(3)].map((_, i) => (
      <div key={i} className="flex gap-4 mb-4">
        <div
          className={`w-[125px] md:w-[148px] ${height} bg-gray-300 rounded-md`}
        />
        <div className="flex flex-col gap-3 flex-1 justify-between">
          <div className="h-4 bg-gray-200 rounded w-1/2" />
          <div className="w-[100px] h-8 bg-gray-300 rounded-lg" />
        </div>
      </div>
    ))}
  </div>
);

const SellerHome = () => {
  const [loading, setLoading] = useState(true);
  const [upcomingApt, setUpcomingApt] = useState(null);
  const [activeOrders, setActiveOrders] = useState(0);
  const [services, setServices] = useState([]);
  const navigate = useNavigate();

  const fetchAllData = async () => {
    try {
      const aptRes = await getUpcomingAppointment({ type: "seller" });
      const ordersRes = await getSellerOrders({
        status: "in_progress",
        type: "seller",
      });
      const servicesRes = await getAllServicesBySellerType({ type: "seller" });
      const apt = aptRes?.response?.data || null;
      const orders = ordersRes?.response?.orders || [];
      const serv = servicesRes?.response?.data || [];

      setUpcomingApt(apt);
      setActiveOrders(orders.length);
      setServices(serv);
    } catch (error) {
      console.error("Error fetching seller dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const handleEdit = (service) => {
    navigate("/seller/addservice", { state: { service } });
  };

  return (
    <div className="bg-[#F7F7F7] h-full">
      {upcomingApt && <UpcomingAppointment upcomingApt={upcomingApt} />}
      {activeOrders > 0 && <ActiveOrder activeOrders={activeOrders} type="seller" />}
      {loading ? (
        <SkeletonCard />
      ) : services?.length > 0 ? (
        <>
          {loading ? (
            <SkeletonCard />
          ) : (
            <>
              <div className="bg-[#F7F7F7] h-full ">
                <TipsAdd />
                <div className="grid md:grid-cols- gap-5 max-w-[1000px] mx-5 md:mx-auto">
                  <div className="bg-[#FCFCFC] rounded-2xl">
                    <div className="flex justify-between items-center px-4 py-6 border-b border-[#E0E0E0]">
                      <span className="text-[#000] text-base md:text-xl font-semibold">
                        My services
                      </span>
                      {services?.length > 3 && (
                        <Link
                          to="/seller/service"
                          className="text-[#0B3CFF] text-sm font-semibold"
                        >
                          VIEW ALL
                        </Link>
                      )}
                    </div>
                    <div className="p-4 space-y-2">
                      {loading ? (
                        <SkeletonCard />
                      ) : services?.length > 0 ? (
                        services.slice(0, 3).map((item) => {
                          const validBanner = item.images?.find((img) => img)
                          console.log(item?.status , "status");
                          
                          return (
                            <div
                              key={item._id}
                              className="flex justify-start gap-5 border-b pb-4"
                            >
                              <div className="w-[125px] md:w-[148px] h-[90px] border relative rounded-lg overflow-hidden">
                                {validBanner ? (
                                  <img
                                    src={validBanner}
                                    alt="Loading..."
                                    className="object-cover h-full w-full"
                                    onError={(e) => {
                                      e.target.src = emptyimg;
                                    }}
                                  />
                                ) : (
                                  <img
                                    src={emptyimg}
                                    alt="emptyimg"
                                    className="object-cover h-full w-full"
                                  />
                                )}
                                <div
                                  className={classNames(
                                    "absolute top-2 text-[10px] py-0.5 px-2 text-white uppercase",
                                    {
                                      "bg-[#5EC064]": item.status === "active",
                                      "bg-[#EB4143]": item.status === "inactivate" || item.status === "deactive",
                                      "bg-[#094ED2]": item.status === "draft",
                                    }
                                  )}
                                >
                                  {item?.status === "inactivate" ? "Deactive" : item?.status?.toUpperCase()}
                                </div>
                              </div>

                              <div className="space-y-4 text-left">
                                <h2 className="text-[#000] text-bgetAllSellerAppointmentsase font-medium">
                                  {item?.title}
                                </h2>
                                <button
                                  onClick={() => handleEdit(item)}
                                  className="flex items-center border border-black px-4 py-2 rounded-lg gap-2"
                                >
                                  <EditIcon size={15} />
                                  <span className="text-sm">Manage</span>
                                </button>
                              </div>
                            </div>
                          )
                        })
                      ) : (
                        <div className="text-gray-500 text-sm">
                          No services found
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

            </>
          )}
        </>
      ) : (
        <>
          <BecomeSeller />
          <BazaarComWork type="seller" />
          <AskedQuestions data={faqData} />
        </>
      )}
    </div>
  );
};

export default SellerHome;
