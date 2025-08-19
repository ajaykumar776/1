import React, { useState, useEffect, lazy, Suspense } from "react";

import { receivedConnectionRequest } from "services/connextApi";
import FilterContext from "components/connext/FilterContext";
import {
  getConnextAllLocations,
  getAllConnextIndustries,
  getAllConnextSubIndustries,
  getAllConnextNatureOfBusiness,
} from "services/connextApi";

import Suggestions from "components/connext/Suggestions";
import { useNavigate } from "react-router-dom";
import WelcomeProficorn from "components/proficorn/WelcomeProficorn";
import { useModal } from "hooks/Modal";

const ConnextTab = lazy(() => import("components/connext/ConnextTab"));
const Requests = lazy(() => import("../components/connext/Requests"));

const SkeletonTab = () => (
  <div className="space-y-4 p-4">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="bg-gray-200 h-14 rounded-md animate-pulse" />
    ))}
  </div>
);

const RequestCardSkeleton = () => (
  <div className="space-y-3 mt-4">
    {[...Array(4)].map((_, i) => (
      <div
        key={i}
        className="bg-gray-100 rounded-lg p-4 animate-pulse flex items-center gap-4"
      >
        <div className="w-12 h-12 bg-gray-300 rounded-full" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-300 rounded w-3/4" />
          <div className="h-3 bg-gray-200 rounded w-1/2" />
        </div>
      </div>
    ))}
  </div>
);



const Connext = ({ searchQuery, proficorn = false }) => {
  const [sidebarTab, setSidebarTab] = useState(0);
  const [receivedRequest, setReceivedRequest] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  // filter state
  const [state, setState] = useState("");
  const [natureBusiness, setNatureBusiness] = useState("");
  const [industry, setIndustry] = useState("");
  const [subIndustry, setSubIndustry] = useState("");

  // State for storing the fetched data
  const [location, setLocation] = useState([]);
  const [industries, setIndustries] = useState([]);
  const [subIndustries, setSubIndustries] = useState([]);
  const [natureOfBusiness, setNatureOfBusiness] = useState([]);
  const [activeTab, setActiveTab] = useState(null);

  const navigate = useNavigate();

  const { openModal, closeModal } = useModal();
  const handleOpenModal = () => {
    openModal("My Modal Title", <WelcomeProficorn closeModal={closeModal} />, {
      size: " w-full m-4 md:w-[600px] lg:w-[892px] !rounded-3xl",
      mode: "modal",
      header: false,
      roudedeCorners: true,
      handleClickOutside: false,
    });
  };

  const fetchReceivedRequests = async () => {
    setIsLoading(true);
    try {
      const response = await receivedConnectionRequest({ isRandom: true, isProficorn: proficorn });
      if (response.status) {
        setReceivedRequest(response?.response.users.slice(0, 5));
      }
    } catch (error) {
      console.error("Failed to fetch received requests:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // const fetchSuggestedConnections = async () => {
  //   const location = auth?.user?.company_details[0].location;
  //   setIsLoading(true);
  //   const isRandom = true; // Assuming you want to fetch random suggestions
  //   try {
  //     const response = await getSuggestedConnections("",isRandom);
  //     if (response.status) {
  //       setSuggestedConnections(response?.response.users);
  //     }
  //   } catch (error) {
  //     console.error("Failed to fetch received requests:", error);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };
  useEffect(() => {
    if (searchQuery) {
      setState(searchQuery.state);
      setNatureBusiness(searchQuery.nature_of_business);
      setIndustry(searchQuery.industry);
      setSubIndustry(searchQuery.sub_industry);
      setTimeout(() => {
        if(proficorn){
          navigate("/proficorn#explore");
        }else{
          navigate("/connext#explore");
        }
      }, 0);
    }
    setState("");
    setNatureBusiness("");
    setIndustry("");
    setSubIndustry("");
    // console.log(searchQuery,"searchQuery...")
  }, [searchQuery]);

  // Fetch data for dropdowns
  const fetchLocations = async () => {
    try {
      const response = await getConnextAllLocations();
      if (response.status) {
        setLocation(response.response.locations); // assuming response.data contains the list of locations
      }
    } catch (error) {
      console.error("Failed to fetch locations:", error);
    }
  };

  const fetchIndustries = async () => {
    try {
      const response = await getAllConnextIndustries();
      if (response.status) {
        setIndustries(response.response.industries); // assuming response.data contains the list of industries
      }
    } catch (error) {
      console.error("Failed to fetch industries:", error);
    }
  };

  const fetchSubIndustries = async () => {
    try {
      const response = await getAllConnextSubIndustries();
      if (response.status) {
        setSubIndustries(response.response.sub_industries); // assuming response.data contains the list of sub-industries
      }
    } catch (error) {
      console.error("Failed to fetch sub-industries:", error);
    }
  };

  const fetchNatureOfBusiness = async () => {
    try {
      const response = await getAllConnextNatureOfBusiness();
      if (response.status) {
        setNatureOfBusiness(response.response.nature_of_business); // assuming response.data contains the list of business nature options
      }
    } catch (error) {
      console.error("Failed to fetch nature of business:", error);
    }
  };

  useEffect(() => {
    fetchData();

    if(proficorn){
      if (localStorage.getItem('proficorn') !== 'true') {
        handleOpenModal();
        localStorage.setItem('proficorn', 'true');
      }
    }

  }, []);

  const handleHashChange = () => {
    const hash = window.location.hash; // e.g., #explore
    if (hash === "#explore") {
      // console.log("Switched to explore due to searchQuery");
      setSidebarTab(0); // Go to Suggestions tab
    } else if (hash === "#connections") {
      setSidebarTab(1); // Received Requests
    } else if (hash === "#requests") {
      setSidebarTab(2); // Sent Requests
    }
  };
  useEffect(() => {
    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [sidebarTab]);

  const fetchData = async () => {
    // Fetch received requests
    // await fetchSuggestedConnections();
    await fetchReceivedRequests();

    // Fetch data for dropdowns
    await fetchLocations();
    await fetchIndustries();
    await fetchSubIndustries();
    await fetchNatureOfBusiness();
  };

  return (
    <div className="max-w-[1220px] mx-auto border-green-500">
       {/* <input
              placeholder="Search by name, location, industry, sub-industry..."
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full text-[12px] md:text-[14px] outline-none bg-transparent leading-[24px] font-normal"
            /> */}
      {searchQuery && (
        <div className="bg-white p-2 hidden md:flex items-center gap-4">
          <div className="text-xl font-semibold px-3 py-1 rounded-full bg-[#FFD763] ">
            People
          </div>
          <div className="flex justify-start items-center gap-2 border-l-2 border-[#E0E0E0] pl-3 ">
            {/* State dropdown */}
            <FilterContext
              options={location?.map((loc) => ({
                label: loc.location,
                value: loc.location,
              }))}
              value={state}
              onChange={(e) => setState(e.target.value)}
              placeholder="Location"
              className="w-[130px]"
            />

            {/* Nature of Business dropdown */}
            <FilterContext
              options={natureOfBusiness?.map((business) => ({
                label: business.nature_of_business + "(" + business.count + ")",
                value: business.nature_of_business,
              }))}
              value={natureBusiness}
              onChange={(e) => setNatureBusiness(e.target.value)}
              placeholder="Nature Of Business"
              className="w-[203px]"
            />

            {/* Industry dropdown */}
            <FilterContext
              options={industries?.map((industry) => ({
                label: industry.industry + "(" + industry.count + ")",
                value: industry.industry,
              }))}
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="Industry"
              className="w-[110px]"
            />

            {/* Sub-industry dropdown */}
            <FilterContext
              options={subIndustries?.map((subIndustry) => ({
                label: subIndustry.sub_industry + "(" + subIndustry.count + ")",
                value: subIndustry.sub_industry,
              }))}
              value={subIndustry}
              onChange={(e) => setSubIndustry(e.target.value)}
              placeholder="Sub Industry"
              className="w-[160px]"
            />
          </div>
        </div>
      )}

      <div
        className="flex gap-x-3 relative xl:gap-x-6 justify-center w-full font-inter max-w-[1220px] mx-auto p-1 md:p-3 overflow-hidden"
        id="ConnextMainPage"
        style={{ height: "92vh", backgroundColor: "#F7F7F7" }}
      >
        {/* LEFT SCROLLABLE CONTENT */}
        <div className="w-full max-w-[672px] h-full overflow-y-auto pr-2 scrollbar-hide">
          <div className="space-y-4">
            <Suspense fallback={<SkeletonTab />}>
              <ConnextTab
                setSidebarTab={setSidebarTab}
                search_data={searchQuery}
                state={state}
                natureBusiness={natureBusiness}
                industry={industry}
                sub_industry={subIndustry}
                Active_tab={activeTab}
                proficorn={proficorn}
              />
            </Suspense>
          </div>
        </div>

        {/* RIGHT NON-SCROLLING COLUMN */}
        <div className="hidden xl:block w-full lg:w-[460px] h-full pt-2 space-y-3 scrollbar-hide">
          {isLoading ? (
            <RequestCardSkeleton />
          ) : sidebarTab === 0 ? (
            <Requests receivedConnectionRequest={receivedRequest} isProficorn={proficorn} />
          ) : sidebarTab === 1 ? (
            <Requests receivedConnectionRequest={receivedRequest} isProficorn={proficorn} />
          ) : sidebarTab === 2 ? (
            <Suggestions data={[]} isProficorn={proficorn} />
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Connext;
