import React, { useMemo } from "react";
import searchIcon from "../../assets/icons/searchIcon.svg";
import ResourcesCard from "./ResourcesCard";
import { EmptyResource } from "./MyResources";
import { useSelector } from "react-redux";
import { useState } from "react";

// Separate component for better organization and reusability
const SearchInput = ({ value, onChange }) => (
  <div className="border border-[#E0E0E0] h-[48px] p-4 flex items-center rounded-[8px] w-full md:w-1/2">
    <img
      src={searchIcon}
      alt="search icon"
      className="object-contain w-4 h-4 mr-3"
    />
    <input
      placeholder="Search by Resource Name"
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full text-[12px] md:text-[14px] outline-none bg-transparent leading-[24px] font-normal"
    />
  </div>
);

// Separate component for category buttons
const CategoryButton = ({ category, isSelected, onClick }) => (
  <button
    onClick={() => onClick(category.value)}
    className={`border rounded-[8px] px-4 py-1 transition-all duration-200 
      ${isSelected 
        ? "bg-blue-600 text-white border-blue-600 hover:bg-blue-700" 
        : "border-[#E0E0E0] text-gray-700 hover:bg-gray-50"
      }`}
  >
    {category.label}
  </button>
);

// Separate component for resource grid
const ResourceGrid = ({ resources }) => (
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
);

const ViewAllResource = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const { myResources } = useSelector((state) => state.growth);

  // Memoize category options
  const categoryOptions = useMemo(() => {
    const uniqueCategories = new Set(
      myResources.map((resource) => resource.category_name || "Unknown")
    );

    return [
      { value: "All", label: "All" },
      ...Array.from(uniqueCategories).map((category) => ({
        value: category,
        label: category,
      })),
    ];
  }, [myResources]);

  // Memoize filtered resources with improved filtering logic
  const filteredResources = useMemo(() => {
    const searchTermLower = searchTerm.toLowerCase();
    
    return myResources.filter((resource) => {
      // Search filter
      const matchesSearch = resource.title.toLowerCase().includes(searchTermLower);
      
      // Category filter
      const matchesCategory = 
        selectedCategory === "All" ||
        (selectedCategory === "Unknown" 
          ? !resource.category_name
          : resource.category_name === selectedCategory);
      
      return matchesSearch && matchesCategory;
    });
  }, [myResources, searchTerm, selectedCategory]);

  return (
    <section className="container mx-auto px-4">
      <div className="flex justify-between items-center flex-col md:flex-row gap-4 mb-6">
        {/* Filter Buttons */}
        <nav className="hidden md:flex flex-wrap gap-2">
          {categoryOptions.map((category) => (
            <CategoryButton
              key={category.value}
              category={category}
              isSelected={selectedCategory === category.value}
              onClick={setSelectedCategory}
            />
          ))}
        </nav>

        {/* Search Input */}
        <SearchInput 
          value={searchTerm}
          onChange={setSearchTerm}
        />
      </div>

      {filteredResources.length > 0 ? (
        <ResourceGrid resources={filteredResources} />
      ) : (
        <EmptyResource />
      )}
    </section>
  );
};

export default ViewAllResource;
