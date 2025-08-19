import React, { use, useEffect, useState } from "react";
import discoverBg from "assets/images/bazaar/discoverBg.png";
import searchIcon from "assets/icons/searchIcon.svg";
import crossIcon from "assets/icons/cancelIcon.svg";
// import fliterSym from "assets/icons/filterSymbol.svg";
import noServices from "assets/images/bazaar/noServices.svg";
import BusinessCard from "../common/BusinessCard";
import ServiceFilter from "./ServiceFilter";
import { getAllServices, getLocations, getIndustry } from "services/bazaarApi";
import { ServiceCardSkeleton } from "components/layout/LayoutSkeletons";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import cx from "classnames";
import FilterSymbol from "assets/IconComponents/FilterSymbol";

const Service = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const category = params.get("category");
  useEffect(() => {
    if (category) {
      setIndustries([category]);
    }
  }, [category]);

  const [isFilter, setIsFilter] = useState(false);
  const [services, setServices] = useState([]);
  const [locations, setLocations] = useState([]);
  const [industries, setIndustries] = useState([]);

  const [allIndustries, setAllIndustries] = useState([]); // all from API
  const [selectedIndustries, setSelectedIndustries] = useState([]); // selected for filter
  const navigate = useNavigate();

  const [filterState, setFilterState] = useState({
    Location: [],
    Industry: [],
  });
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [debounceTimeout, setDebounceTimeout] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [limit, setLimit] = useState(32);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchServices(1, query, filterState.Location, filterState.Industry);
    fetchLocations();
    fetchIndustries();
  }, []);

  const fetchServices = async (page, title, location, industry) => {
    try {
      const params = { type: "buyer", page, limit: limit };
      if (title) params.title = title;
      if (location?.length) params["location[]"] = location;
      if (industry?.length) params["industry[]"] = industry;
      setLoading(true);

      const data = await getAllServices(params);
      const servicesData = data?.data || [];

      if (page === 1) {
        setServices(servicesData);
      } else {
        setServices((prev) => [...prev, ...servicesData]);
      }
      setHasMore(data.totalPages !== data.currentPage);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error("Failed to fetch services", error);
    }
  };

  const fetchLocations = async () => {
    try {
      const response = await getLocations({ page: 1, limit: 10000 });
      const locationsData =
        response?.response?.locations?.map((loc) => loc.location) || [];
      setLocations(locationsData);
    } catch (error) {
      console.error("Failed to fetch locations", error);
    }
  };

  const fetchIndustries = async () => {
    try {
      const response = await getIndustry();
      const industriesData =
        response?.response?.industries?.map((ind) => ind.industry) || [];
      setIndustries(industriesData);
      setAllIndustries(industriesData.slice(0, 4));
    } catch (error) {
      console.error("Failed to fetch industries", error);
    }
  };

  const handleViewMore = () => {
    if (!hasMore) return;
    const newPage = page + 1;
    setPage(newPage);
    fetchServices(newPage, query, filterState.Location, filterState.Industry);
  };

  useEffect(() => {
    if (debounceTimeout) clearTimeout(debounceTimeout);

    const timeout = setTimeout(() => {
      setPage(1);
      fetchServices(1, query, filterState.Location, filterState.Industry);
    }, 300);

    setDebounceTimeout(timeout);

    return () => clearTimeout(timeout);
  }, [query, filterState]);

  const handleChange = (event) => {
    setQuery(event.target.value);
  };

  const handleClearInput = () => {
    setQuery("");
    setPage(1);
    fetchServices(1, "");
    setFilterState({
      Location: [],
      Industry: [],
    });
  };

  const handleSearchClick = () => {
    setPage(1);
    fetchServices(1, query, filterState.Location, filterState.Industry);
  };

  const handleFilterChange = (newFilterState) => {
    setFilterState(newFilterState);
    setPage(1);
    fetchServices(1, query, newFilterState.Location, newFilterState.Industry);
  };

  // useEffect(() => {
  //   if (category && !selectedIndustries.includes(category)) {
  //     const updated = [...selectedIndustries, category];
  //     setSelectedIndustries(updated);
  //     setFilterState((prev) => ({
  //       ...prev,
  //       Industry: updated,
  //     }));
  //     fetchServices(1, query, filterState.Location, updated);
  //   }
  // }, [category]);

  const handleAddIndustryFilter = (industry) => {
    const updated = [...selectedIndustries, industry];
    setSelectedIndustries(updated);
    setFilterState((prev) => ({ ...prev, Industry: updated }));
    fetchServices(1, query, filterState.Location, updated);
  };

  const handleRemoveIndustryFilter = (industry) => {
    const updated = selectedIndustries.filter((i) => i !== industry);
    setSelectedIndustries(updated);
    setFilterState((prev) => ({ ...prev, Industry: updated }));
    fetchServices(1, query, filterState.Location, updated);

    // Remove from route if it came via query param
    const currentParams = new URLSearchParams(location.search);
    if (industry === params.get("industry")) {
      currentParams.delete("industry");
      navigate({
        pathname: location.pathname,
        search: currentParams.toString(),
      });
    }
  };

  useEffect(() => {
    const category = params.get("industry");
    if (category && !selectedIndustries.includes(category)) {
      handleAddIndustryFilter(category);
    }
    const element = document.getElementById("pageScroll");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <>
      <div
        id="pageScroll"
        className="relative pb-10 overflow-hidden max-w-[1220px] mx-auto bg-white"
      >
        <div className="absolute top-0 left-0 h-[100px] md:h-[150px] w-full">
          <img
            src={discoverBg}
            alt="discoverBg"
            className="w-full h-full object-left-top"
          />
        </div>
        <div className="relative pt-2 md:pt-5">
          <div className="max-w-[624px] space-y-3 mx-auto">
            <div className="py-5">
              <h1 className="text-[18px] md:text-xl xl:text-2xl font-semibold">
                Best Services for your business
              </h1>
              <p className="hidden md:inline text-[14px] xl:text-base mt-4 font-normal">
                Find the Best Services from the Best Sellers for your business
              </p>
            </div>

            <div className="bg-white relative rounded-full p-2 flex w-[95%] mx-auto justify-between items-center border border-gray-300 focus-within:border-transparent focus-within:ring-1 focus-within:ring-[#EF9A19] focus-within:ring-offset-2 focus-within:ring-offset-white h-[40px] md:h-[52px]">
              <input
                type="text"
                value={query}
                onChange={handleChange}
                placeholder="Search for services by name, seller name, location"
                className="text-[12px] md:text-[16px] font-normal w-full outline-none pl-4"
              />
              {query ? (
                <div className=" cursor-pointer" onClick={handleClearInput}>
                  <img
                    src={crossIcon}
                    alt="clear icon"
                    className="object-contain"
                  />
                </div>
              ) : (
                <div
                  className="bg-[#EF9A19] rounded-full flex justify-center items-center p-2 cursor-pointer"
                  onClick={handleSearchClick}
                >
                  <img
                    src={searchIcon}
                    alt="search icon"
                    className="object-contain w-5 h-5"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="mx-3 overflow-hidden">
            <div className="text-left mx-4 flex my-4 justify-start items-center gap-x-1 md:gap-x-6 py-4">
              <div
                onClick={() => setIsFilter(true)}
                className={cx(
                  "cursor-pointer flex py-[6px] px-4 rounded-lg shadow-md justify-center items-center gap-x-3",
                  {
                    "bg-black text-white":
                      filterState?.Location?.length > 0 ||
                      filterState?.Industry?.length > 0,
                    "bg-[#FDFBFB] border border-[#EBEBEB] text-black":
                      filterState?.Location?.length === 0 &&
                      filterState?.Industry?.length === 0,
                  }
                )}
              >
                <FilterSymbol
                  isActive={
                    filterState?.Location?.length > 0 ||
                    filterState?.Industry?.length > 0
                  }
                />
                <span className="text-[12px] md:text-[14px] font-normal">
                  Filter
                </span>
              </div>

              <div className=" p-1 overflow-x-scroll scrollbar-hide flex items-center gap-2 whitespace-nowrap">
                <div className="flex  items-center gap-2 whitespace-nowrap ">
                  {selectedIndustries.sort().map((item) => (
                    <div
                      key={item}
                      className="flex  bg-[#F9FAFB] border font-medium border-[#D1D5DB] text-[#3D3D3D] h-[34px] px-4 rounded-lg shadow items-center gap-x-2 cursor-pointer text-[12px] md:text-sm"
                    >
                      <span>{item}</span>

                      <span onClick={() => handleRemoveIndustryFilter(item)}>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M3 3L13 13M13 3L3 13"
                            stroke="#525252"
                            strokeWidth="1.5"
                          />
                        </svg>
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex  items-center gap-3 whitespace-nowrap">
                  {allIndustries
                    .filter((item) => !selectedIndustries.includes(item))
                    .slice(0, 4)
                    .map((item, index) => (
                      <span
                        key={index}
                        onClick={() => handleAddIndustryFilter(item)}
                        className="bg-[#fff] border border-[#EBEBEB] px-4 h-[34px] flex justify-center items-center rounded-md text-[12px] md:text-sm shadow-sm cursor-pointer hover:bg-[#F5F5F5] hover:border-[#D9D9D9] "
                      >
                        {item}
                      </span>
                    ))}
                </div>
              </div>
            </div>

            {loading && services?.length === 0 ? (
              <ServiceCardSkeleton />
            ) : services?.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5 xl:gap-8 mx-3 md:mx-5 mb-3 ">
                {services?.map((card) => (
                  <BusinessCard
                    key={card?._id}
                    id={card?._id}
                    title={card?.title}
                    category={card?.industry}
                    profileImage={card?.createdBy?.profile_url}
                    name={`${card?.createdBy?.fname} ${card?.createdBy?.lname}`}
                    fname={card?.createdBy?.fname}
                    lname={card?.createdBy?.lname}
                    location={card?.location}
                    banner_image={card?.images}
                  />
                ))}
              </div>
            ) : (
              <NoDataServices
                query={query}
                clearInput={handleClearInput} // <-- Clear input function
              />
            )}
            {hasMore && (
              <div
                onClick={handleViewMore}
                className={`text-center text-[#0B3CFF] text-[12px] md:text-[14px] hover:underline font-semibold mt-5 md:mt-10 ${
                  !hasMore ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                }`}
                disabled={!hasMore}
              >
                {services?.length > 0 ? "VIEW MORE" : ""}
              </div>
            )}
          </div>
        </div>
      </div>
      {isFilter && (
        <ServiceFilter
          isOpen={isFilter}
          onCancel={() => setIsFilter(false)}
          onFilterChange={handleFilterChange}
          locations={locations}
          industries={industries}
          selectedData={filterState} // <-- Persist filters across open/close
        />
      )}
    </>
  );
};

export default Service;

const NoDataServices = ({ query, clearInput }) => {
  return (
    <div className="flex flex-col justify-center items-center max-w-[370px] mx-auto space-y-4">
      <img src={noServices} alt="noServices" className="object-contain" />
      <h2 className="text-[18px] md:text-[18px] font-normal leading-[100%]">
        {query ? `No results found for "${query}"` : "No results found"}
      </h2>
      <p className="text-[#7A7A7A] text-[12px] md:text-[14px] font-normal leading-[140%]">
        We could not find any services that match your search. Try a new search
        or tell us your requirement.
      </p>
      <button
        className="bg-[#000] text-white rounded-lg px-6 py-3 font-semibold text-[14px] md:text-base"
        onClick={() => clearInput()}
      >
        Browse Services
      </button>
    </div>
  );
};
