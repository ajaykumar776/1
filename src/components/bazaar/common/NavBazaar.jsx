import cx from "classnames";
import React, { useState, useEffect, use } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { getAllSellerAppointments } from "services/bazaarApi";

const NavBazaar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("buy");
  const [userType, setUserType] = useState("");
  const [appointmentCounts, setAppointmentCounts] = useState(0);

  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);

  useEffect(() => {
    setUserType(c_user?.program_type?.type);
  }, [c_user]);

  const bazaarItems = [
    { title: "Home", link: "/bazaar" },
    { title: "Services", link: "/bazaar/buyer-Service" },
    { title: "Sellers", link: "/bazaar/buyer-seller" },
    {
      title: "My Appointments",
      link: "/bazaar/buyer-appointment",
    },
    { title: "Orders", link: "/bazaar/buyer-orders" },
  ];

  const fetchAppointmentCounts = async () => {
    try {
      const type = activeTab === "buy" ? "buyer" : "seller";
      const requestAppointment = await getAllSellerAppointments({
        status: "requests",
        type: type,
        is_bazaar: true,
        limit: 10000,
        page: 1,
      });

      if (requestAppointment.status) {
        // console.log("Appointment counts response:", requestAppointment);
        setAppointmentCounts(requestAppointment?.response?.totalCount);
      }
    } catch (error) {
      console.error("Failed to fetch appointment counts", error);
    }
  };

  useEffect(() => {
    fetchAppointmentCounts();
  });

  const sellerItems = [
    { title: "Home", link: "/seller" },
    { title: "My Services", link: "/seller/service" },
    {
      title: "Appointments",
      link: "/seller/appointment",
    },
    { title: "Orders", link: "/seller/orders" },
  ];
  const menuItems = activeTab === "buy" ? bazaarItems : sellerItems;

  useEffect(() => {
    if (location.pathname.startsWith("/bazaar")) {
      setActiveTab("buy");
    } else if (location.pathname.startsWith("/seller")) {
      setActiveTab("sell");
    }
  }, [location.pathname]);

  return (
    <div>
      {/* Navbar */}
      <nav className="bg-[#fff]  flex justify-between items-center  px-1 sm:px-3 py-1 ">
        {/* Navigation Items */}
        <div className="flex overflow-x-auto space-x-3 md:space-x-6 p-4 scrollbar-hide">
          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.link;

            const showAppointmentCount =
              ["Appointments", "My Appointments"].includes(item.title) &&
              appointmentCounts > 0;

            return (
              <div
                key={index}
                className={cx("pr-4 flex ", {
                  "border-r": index !== menuItems.length - 1,
                })}
              >
                <button
                  className={cx(
                    "text-[14px] md:text-[16px] leading-[100%] cursor-pointer  text-[#8F8F8F] font-normal whitespace-nowrap",
                    {
                      "!text-[#141414] !font-bold": isActive,
                    }
                  )}
                >
                  <div className="flex items-center gap-x-1">
                    <span
                      className="hover:underline"
                      onClick={() => navigate(item.link)}
                    >
                      {item.title}
                    </span>

                    {showAppointmentCount && (
                      <div className="bg-[#EB4143] rounded-full w-6 h-6 flex items-center text-sm font-light justify-center text-white">
                        {" "}
                        {appointmentCounts}
                      </div>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {userType == "MBA" && (
          <>
            <div className=" hidden sm:inline-flex bg-[#FFFDFD] border border-[#EBEBEB] rounded-lg px-2 py-1 gap-x-2">
              <button
                onClick={() => {
                  setActiveTab("buy");
                  navigate("/bazaar");
                }}
                className={cx(
                  "px-4 py-1 rounded-md text-[14px] font-medium",
                  activeTab === "buy"
                    ? "bg-[#141414] text-white"
                    : "bg-transparent text-[#8F8F8F] hover:bg-[#F5F5F5]"
                )}
              >
                Buy
              </button>

              <button
                onClick={() => {
                  setActiveTab("sell");
                  navigate("/seller");
                }}
                className={cx(
                  "px-4 py-1 rounded-md text-[14px] font-medium",
                  activeTab === "sell"
                    ? "bg-[#141414] text-white"
                    : "bg-transparent text-[#8F8F8F] hover:bg-[#F5F5F5]"
                )}
              >
                Sell
              </button>
            </div>


            
             <div className="flex sm:hidden items-center gap-x-2 bg-white h-full">
                <div className="w-[60px] bg-[#E0E0E0] rounded-full  h-[28px] text-[12px] md:text-[16px] gap-x-3  flex  items-center justify-between relative cursor-pointer px-2">
                  <div
                    className={`absolute top-[4px]  left-[2px] w-5 h-5 rounded-full bg-white transition-all duration-300 ${
                      activeTab === "sell"
                        ? "translate-x-[33px]"
                        : "translate-x-0.5"
                    }`}
                  ></div>
                  {activeTab === "buy" ? (
                    <div
                      className="text-right text-[#141414] font-medium ml-2 w-full z-10 mt-0.3"
                      onClick={() => {setActiveTab("sell") ;  navigate("/seller");} }
                    >
                      <span className="text-[12px] md:text-[16px]">Sell</span>
                    </div>
                  ) : (
                    <div
                      className="text-left text-[#141414] font-medium -mr-1 w-full z-10"
                      onClick={() => { setActiveTab("buy") ; navigate("/bazaar");}}
                    >
                      <span className="text-[12px] md:text-[16px]">Buy</span>
                    </div>
                  )}
                </div>
             </div>

             
          </>
        )}
      </nav>
    </div>
  );
};

export default NavBazaar;
