import SelectInput from "components/shared/SelectInput";
import React, { useState, useEffect } from "react";
import searchIcon from "../../assets/icons/searchIcon.svg";
import ResourcesCard from "./ResourcesCard";
import NoResource from "../../assets/images/NoResource.svg";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const MyResources = ({ setActiveTab }) => {
  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);
  const userType = c_user ? c_user?.program_type?.type : "";

  const [searchTerm, setSearchTerm] = useState("");
  const { myResources } = useSelector((state) => state.growth);

  const [resources, setResources] = useState(myResources);

  const [categoryOptions, setCategoryOptions] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Extract unique categories and ensure "Unknown" for missing values
    const uniqueCategories = new Set(
      myResources.map((resource) => resource.category_name || "Unknown")
    );

    // Convert to dropdown format and include "All" at the top
    const formattedCategories = [
      { value: "All", label: "All" }, // Ensure "All" is the first option
      ...Array.from(uniqueCategories).map((category) => ({
        value: category,
        label: category,
      })),
    ];

    setCategoryOptions(formattedCategories);
  }, [myResources]);

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      const filterResource = myResources.filter(
        (resource) =>
          (selectedCategory === "All" ||
            (resource.category_name || "Unknown") === selectedCategory) &&
          resource.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setResources(filterResource);
      setLoading(false);
    }, 300);
    return () => clearTimeout(timeout);
  }, [myResources, selectedCategory, searchTerm]);

    const SkeletonCard = () => (
    <div className="animate-pulse bg-gray-100 rounded-lg h-[300px] w-full"></div>
  );

  return (
    <div className="mt-2 mb-10">
      {/* Header */}

      {/* Search and Filter Section */}
      <div className="flex justify-between items-center flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="hidden md:flex border border-[#E0E0E0] h-[38px] p-4 items-center rounded-[8px] w-full md:w-[50%] xl:w-[30%]">
          <img
            src={searchIcon}
            alt="search icon"
            className="object-contain w-4 h-4 mr-3"
          />
          <input
            placeholder="Search by Resource Name"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-[12px] md:text-[14px] outline-none bg-transparent leading-[24px] font-normal"
          />
        </div>

        {/* Select Dropdowns */}
        <div className="flex gap-4 w-full md:w-[40%] xl:w-[20%] md:mx-2 md:mr-2 justify-end items-center flex-col md:flex-row mx-5">
          <SelectInput
            id="industry2"
            options={categoryOptions}
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            required
            placeholder="Select Categories"
          />
        </div>
      </div>

      {/* Resources Grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 mt-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      ) : resources.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 mt-4">
          {resources.map((card) => (
            <ResourcesCard
              key={card._id}
              title={card.title}
              imageUrl={card?.coverImage?.thumbnail}
              card={card}
            />
          ))}
        </div>
      ) : (
        <EmptyResource setActiveTab={setActiveTab} userType={userType} />
      )}
    </div>
  );
};

export default MyResources;

export const EmptyResource = ({ setActiveTab, userType }) => {
  const navigate = useNavigate();
  return (
    <div className="w-[300px] mx-auto flex justify-center items-center flex-col py-14 space-y-5">
      <img src={NoResource} alt="No Resource" className="object-contain" />
      <h2 className="text-[16px] font-bold leading-[135%]">No Resources</h2>
      <div className="text-[#525252] text-[14px] font-normal leading-[24px] text-center">
        Currently you don’t have any resources.
      </div>

      {userType === "MBA" ||
        (userType === "GAP" && (
          <button
            onClick={() => navigate("/growth#my-programs")}
            className="inline bg-[#141414] text-white text-[16px] leading-[100%] tracking-[-0.032px] font-medium rounded-[75px] py-[12px] px-[24px]"
          >
            Go to My Programs
          </button>
        ))}
    </div>
  );
};

