import React, { useState, useEffect } from "react";
import Explorebg from "assets/images/bazaar/Explorebg.png";
import searchIcon from "assets/icons/searchIcon.svg";
import fliterSym from "assets/icons/filterSymbol.svg";
import noSeller from "assets/images/bazaar/noseller.svg";
import ProfileCard from "../common/ProfileCard";
import { getIndustry, getLocations, getSellers } from "services/bazaarApi";
import { SellerCardSkeleton } from "components/layout/LayoutSkeletons";
import ServiceFilter from "./ServiceFilter";
import crossIcon from "assets/icons/cancelIcon.svg";


const Seller = () => {
  const [cardData, setCardData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const [isFilter, setIsFilter] = useState(false);
  const [locations, setLocations] = useState([]);
  const [industries, setIndustries] = useState([]);
  const [filterState, setFilterState] = useState({ Location: [], Industry: [] });

  const [searchText, setSearchText] = useState("");

  // Fetch filters on mount
  useEffect(() => {
    fetchLocations();
    fetchIndustries();
  }, []);

  const fetchLocations = async () => {
    try {
      const response = await getLocations();
      const locationsData = response?.response?.locations?.map((loc) => loc.location) || [];
      setLocations(locationsData);
    } catch (error) {
      console.error("Failed to fetch locations", error);
    }
  };

  const fetchIndustries = async () => {
    try {
      const response = await getIndustry();
      const industriesData = response?.response?.industries?.map((ind) => ind.industry) || [];
      setIndustries(industriesData);
    } catch (error) {
      console.error("Failed to fetch industries", error);
    }
  };

  const getSeller = async (page = 1, filters = filterState, search = searchText) => {
    try {
      setLoading(true);

      const params = {
        page,
        limit: 40,
        search,
        industry: filters.Industry,
        location: filters.Location,
      };

      const response = await getSellers(params);
      if (response?.status) {
        const sellerList = response.response.data;

        if (page === 1) {
          setCardData(sellerList);
        } else {
          setCardData((prevData) => [...prevData, ...sellerList]);
        }

        setTotalPages(response.response.totalPages || 1);
      }
    } catch (error) {
      console.error("Error fetching seller data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch sellers when filters, search, or page changes
  useEffect(() => {
    getSeller(currentPage, filterState, searchText);
  }, [currentPage, filterState, searchText]);

  // Handle search input
  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
    setCurrentPage(1);
  };

  // Handle filters
  const handleFilterChange = (newFilterState) => {
    setFilterState(newFilterState);
    setCurrentPage(1);
  };

  const handleViewMore = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const clearSearch = () => setSearchText("");

  return (
    <>
      <div className="relative pb-10 bg-[#FFFEFB] min-h-screen max-w-[1220px] mx-auto">
        <div className="absolute top-0 left-0 h-[100px] md:h-[150px] w-full">
          <img src={Explorebg} alt="Explorebg" className="w-full h-full object-left-top" />
        </div>

        <div className="relative pt-2 md:pt-5">
          <div className="max-w-[624px] space-y-3 mx-auto py-5">
            <h1 className="text-[18px] md:text-xl xl:text-2xl font-semibold">
              Best Sellers for your business
            </h1>
            <p className="hidden md:block text-[14px] xl:text-base mt-4 font-normal">
              Find the Best Services from the Best Sellers for your business
            </p>

            <div className="bg-white relative rounded-full p-2 flex w-[95%] mx-auto justify-between items-center border h-[40px] md:h-[52px] border-gray-300 focus-within:ring-1 ring-[#EF9A19]">
              <input
                type="text"
                name="search"
                value={searchText}
                onChange={handleSearchChange}
                placeholder="Search for sellers by name, industry, sub-industry or location"
                className="text-[12px] md:text-[16px] font-normal w-full outline-none pl-4"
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

          <div className="mx-3">
            {/* Filter Button */}
              <div className="text-left mx-4 flex my-4 justify-start items-center gap-x-6 py-4">
                <div
                  className="cursor-pointer flex bg-[#FDFBFB] border border-[#EBEBEB] py-[6px] px-4 rounded-lg shadow-md justify-center items-center gap-x-3"
                  onClick={() => setIsFilter(true)}
                >
                  <img src={fliterSym} alt="fliterSym" />
                  <span className="text-[12px] md:text-[14px] font-normal">Filter </span>
                </div>
              </div>

            {/* Seller Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-5 mt-4 mx-2">
              {loading ? (
                Array.from({ length: 10 }).map((_, index) => <SellerCardSkeleton key={index} />)
              ) : cardData?.length > 0 ? (
                cardData?.map((card, index) => (
                  <ProfileCard
                    key={`${card?._id}-${index}`}
                    name={`${card?.fname} ${card?.lname}`}
                    fname={card?.fname}
                    lname={card?.lname}
                    profession={card?.company_details?.industry || "—"}
                    image={card?.profile_url || ""}
                    user_id={card?._id}
                  />
                ))
              ) : (
               <div className="col-span-5">
                 <NoDataSellers />
               </div>
              )}
            </div>

            {/* View More Button */}
            {currentPage < totalPages && !loading && (
              <div
                className="text-center text-[#0B3CFF] text-[12px] md:text-[14px] font-semibold mt-5 cursor-pointer"
                onClick={handleViewMore}
              >
                VIEW MORE
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Filter Modal */}
      {isFilter && (
        <ServiceFilter
          isOpen={isFilter}
          onCancel={() => setIsFilter(false)}
          onFilterChange={handleFilterChange}
          locations={locations}
          industries={industries}
          selectedData={filterState}
        />
      )}
    </>
  );
};

const NoDataSellers = () => (
  <div className="flex flex-col justify-center items-center max-w-[370px] mx-auto space-y-4 pt-10">
    <img src={noSeller} alt="noServices" className="object-contain" />
    <h2 className="text-[16px] md:text-[20px] font-normal">No Sellers found</h2>
    <p className="text-[#7A7A7A] text-[12px] md:text-[14px] font-normal">
      Once you have enquired with a seller, it will appear here
    </p>
  </div>
);

export default Seller;
