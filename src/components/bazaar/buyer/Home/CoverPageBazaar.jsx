import React, { useEffect, useState, useCallback } from "react";
import debounce from "lodash.debounce";
import coverImg from "assets/images/bazaar/coverImg.png";
import searchIcon from "assets/icons/searchIcon.svg";
import BestService from "./BestService";
import { getAllServices, getAllServicesBySellerType, getSellerOrders, getUpcomingAppointment } from "services/bazaarApi";
import { UpcomingAppointment } from "components/bazaar/seller/Home/UpcomingAppointment";
import { ActiveOrder } from "components/bazaar/seller/Home/ActiveOrder";
import { SearchIcon } from "lucide-react";


const CoverPageBazaar = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const [services, setServices] = useState([]);
  const [upcomingApt, setUpcomingApt] = useState(null);
  const [activeOrders, setActiveOrders] = useState(0);
  const [loading, setLoading] = useState(true);
  const tags = ['Web development', 'Graphic design', 'Accounting'];



    const fetchAllData = async () => {
      try {
        const aptRes  = await getUpcomingAppointment({ type: "buyer" });
        const ordersRes = await getSellerOrders({status: "in_progress", type: "buyer"});
        const servicesRes = await getAllServicesBySellerType({ type: "buyer" });
        const apt = aptRes?.response?.data || null;
        const orders = ordersRes?.response?.orders || [];
        const serv = servicesRes?.response?.data || [];
  
        setUpcomingApt(apt);
        setActiveOrders(orders.length);
      } catch (error) {
        console.error("Error fetching seller dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

      useEffect(() => {
        fetchAllData();
      }, []);

  // 🧠 Debounced service fetcher
  const debouncedFetchServices = useCallback(
    debounce(async (searchValue, locationList) => {
      try {
        const params = {
          type: "buyer",
          page: 1,
          limit: 8,
          title: searchValue,
        };
        const data = await getAllServices(params);
        setServices(data.data);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    }, 500),
    [] // only initialize once
  );

  // 🧠 UseEffect that triggers when searchTerm changes
  useEffect(() => {
    debouncedFetchServices(searchTerm);
    return () => {
      debouncedFetchServices.cancel(); // cleanup
    };
  }, [searchTerm]);

  const handleInputChange = (event) => {
    const value = event.target.value;
    setSearchTerm(value);
  };

  const handleTagClick = (tag) => {
    setSearchTerm(tag);
  };

  
  return (
    <>
      <div
        className="bg-cover bg-center bg-no-repeat py-16 xl:py-24 h-[150px] md:h-full"
        style={{ backgroundImage: `url(${coverImg})`, paddingTop: "53px" }}
      >
        <div className="text-center flex flex-col items-center justify-center h-full max-w-[624px] space-y-6 mx-auto">
          <h1 className="text-[18px] lg:text-3xl xl:text-[40px] lg:leading-[48px] font-semibold text-white mt-14 md:mt-0">
            {/* Empowering Indian MSMEs with Quality Services  */}
            Helping MSMEs Find Trusted Services
          </h1>

          <div className="bg-white relative  rounded-full p-2 flex w-[95%] justify-between items-center focus-within:outline-none focus-within:ring-2 focus-within:ring-[#EF9A19] focus-within:ring-offset-2 focus-within:ring-offset-white focus-within:shadow-lg">
            <input
              type="text"
              placeholder="Search for services by name, seller name, location"
              value={searchTerm}
              onChange={handleInputChange}
              className="text-[12px] md:text-[16px] font-normal w-full outline-none pl-4"
            />
            <div className="bg-[#EF9A19] rounded-full flex justify-center items-center w-[20px] md:w-[45px] h-[20px] md:h-[36px] cursor-pointer">
              {/* <img
                src={searchIcon}
                alt="search icon"
                className="object-contain w-4 md:w-5 h-4 md:h-5"
              /> */}

              <SearchIcon size={20} color="white"  />
            </div>
          </div>

          <div className="hidden md:flex gap-2">
            {tags.map((tag, index) => (
              <div
                key={index}
                className="flex justify-start items-center p-2 rounded-full bg-[#D9D9D933] gap-x-2 cursor-pointer"
                onClick={() => handleTagClick(tag)}
              >
                <img src={searchIcon} alt="search icon" className="object-contain w-4 h-4" />
                <span className="text-white text-[12px] font-medium">{tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {
        <>
        {upcomingApt && <UpcomingAppointment upcomingApt={upcomingApt} />}
        {activeOrders > 0 && <ActiveOrder activeOrders={activeOrders} type="buyer" />}
      </>
      }

         {/* Explore by Industries Section */}
      

      <BestService services={services} />
      
    </>
  );
};

export default CoverPageBazaar;
