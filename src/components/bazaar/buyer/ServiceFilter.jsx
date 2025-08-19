import React, { useState, useEffect } from "react";
import searchIcon from "assets/icons/searchIcon.svg";
import industryIcon from "assets/icons/industryIcon.svg";
import cx from "classnames";
import loactionIcon from "assets/icons/locationIcon.svg";
import ArrowIcon from "assets/IconComponents/ArrowIcon";
import useModalScrollLock from "hooks/useModalScrollLock";

const ServiceFilter = ({
  isOpen,
  onCancel,
  locations = [],
  industries = [],
  onFilterChange,
  selectedData,
}) => {
  useModalScrollLock(isOpen);

  const [activeFilter, setActiveFilter] = useState("Location");
  const [searchInput, setSearchInput] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    Location: selectedData?.Location || [],
    Industry: selectedData?.Industry || [],
  });
  const [filterData, setFilterData] = useState({
    Location: locations,
    Industry: industries,
  });

  // Update filterData whenever locations or industries change
  useEffect(() => {
    setFilterData({
      Location: locations || [], // Ensure locations is an array
      Industry: industries || [], // Ensure industries is an array
    });
  }, [locations, industries]);

  const industryItems = [
    {
      id: 1,
      title: "Location",
      icon: loactionIcon,
      active: activeFilter === "Location",
    },
    {
      id: 2,
      title: "Industry",
      icon: industryIcon,
      active: activeFilter === "Industry",
    },
  ];

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    setSearchInput(""); // Clear search input when switching filters
  };

  const handleSearchInputChange = (e) => {
    setSearchInput(e.target.value);
  };

  const handleCheckboxChange = (filterType, value) => {
    setSelectedFilters((prev) => {
      const updatedFilters = prev[filterType].includes(value)
        ? prev[filterType].filter((item) => item !== value)
        : [...prev[filterType], value];
      return { ...prev, [filterType]: updatedFilters };
    });
  };

  // Safely access filterData[activeFilter] and provide a fallback
  const filteredData = (filterData[activeFilter] || []).filter(
    (value) => value && value.toLowerCase().includes(searchInput.toLowerCase())
  );

  const handleShowResults = () => {
    onFilterChange(selectedFilters); // Pass the selected filters to the parent component
    onCancel(); // Close the filter modal
  };

  return (
    <div
      className={`fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50 ${
        isOpen ? "" : "hidden"
      }`}
    >
      <div className="bg-white relative lg:min-w-[780px] max-w-[780px] md:rounded-lg overflow-hidden h-full md:h-auto w-full">
        <div className="md:bg-[#EDF8E2] w-full flex md:justify-between gap-3 p-5">
          <div className="rotate-180 cursor-pointer" onClick={onCancel}>
            <ArrowIcon width="24" height="24" />
          </div>
          <div className="text-2xl leading-[100%] font-semibold">Filters</div>
          <button
            onClick={onCancel}
            className="hidden md:inline-block text-lg text-[#525252] cursor-pointer"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1 1L11 11M11 1L1 11" stroke="#525252" strokeWidth="1.5"/>
</svg>

          </button>
        </div>

        <div className="p-1 md:p-3 m-2 grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-4 flex justify-start items-center md:block">
            {industryItems?.map((item) => (
              <div
                key={item.id}
                className={cx(
                  "flex justify-start items-center md:gap-x-3 rounded-lg p-2",
                  {
                    "!bg-[#000] md:!bg-[#F9F9F9]": item.active,
                  }
                )}
                onClick={() => handleFilterClick(item.title)}
              >
                <span
                  className={cx(
                    "text-[14px] md:text-base font-medium leading-[100%] line-clamp-1",
                    {
                      "!text-white md:!text-[#141414]": item.active,
                    }
                  )}
                >
                  {item.title}
                </span>
              </div>
            ))}
          </div>
          <div className="col-span-12 md:col-span-8">
            <div className="bg-white relative rounded-lg p-3 flex w-[95%] mx-auto justify-between items-center border border-gray-300 focus-within:border-transparent focus-within:ring-1 focus-within:ring-[#EF9A19] focus-within:ring-offset-2 focus-within:ring-offset-white">
              <img
                src={searchIcon}
                alt="search icon"
                className="object-contain w-4 md:w-5 h-4 md:h-5"
              />
              <input
                type="text"
                placeholder={`Search for ${activeFilter.toLowerCase()}`}
                value={searchInput}
                onChange={handleSearchInputChange}
                className="text-[12px] md:text-[16px] font-normal w-full outline-none pl-4"
              />
            </div>
            <div className="bg-white rounded-lg p-4 mt-4 h-full md:h-[280px] w-[95%] mx-auto overflow-y-auto">
              {filteredData.length === 0 ? (
                <div className="text-center text-[#999999] py-4">
                  No results found
                </div>
              ) : (
                filteredData.map((value, index) => (
                  <div
                    key={index}
                    className="flex justify-start items-start gap-x-3 mb-2 py-1 "
                  >
                    <div className="shrink-0">
                      <input
                      type="checkbox"
                      // className="w-5 h-6 rounded-full accent-green-500 checked:text-white"
                  className="mr-2 w-[20px] h-[20px] border border-[#E0E0E0]  rounded-md bg-white checked:bg-green-500 checked:before:content-['✓'] checked:before:text-white checked:before:absolute checked:before:-top-0.5    checked:before:left-[3px] focus:outline-none appearance-none relative"

                      checked={selectedFilters[activeFilter].includes(value)}
                      onChange={() => handleCheckboxChange(activeFilter, value)}
                    />
                    </div>
                    <span className="text-base text-[#666666] mt-1 text-left font-normal leading-[100%] line-clamp-1 p">
                      {value}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="fixed bottom-0 md:relative border-t w-full flex justify-between items-center px-7 py-3">
          <div
            className="text-[14px] leading-[130%] text-[#3D3D3D] font-medium cursor-pointer"
            onClick={() => setSelectedFilters({ Location: [], Industry: [] })}
          >
            Clear all
          </div>
          <button
            onClick={handleShowResults} // Call the handleShowResults function
            className="bg-[#000] cursor-pointer text-white rounded-lg px-6 py-2 font-semibold text-[14px]"
          >
            Show results
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceFilter;
