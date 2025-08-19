import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import cx from "classnames";
import DownArrow from "../../assets/IconComponents/DownArrow";


import searchIcon from "assets/icons/searchIcon.svg";


const SelectInputDynLocation = ({ label, id, value, onChange, required, disabled = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [options, setOptions] = useState([]);
  const dropdownRef = useRef(null);
  const [locationData, setLocationData] = useState({
    name: "",
    lat: "",
    lng: "",
    country: "",
    state: "",
    city: "",
    pincode: "",
  });
  const API_URL = process.env.REACT_APP_QL_API_URL ?? 'http://13.233.145.71:3000/api/'

  // const API_URL = process.env.REACT_APP_QL_API_URL;

  // useEffect(() => {
  // 	if (value) {
  // 		setQuery(value)
  // 	}
  // }, [value])

  // Fetch location options from Google Places API using axios
  const fetchLocations = async (query) => {
    const url = `${API_URL}g/places?input=${encodeURIComponent(query)}`;
    try {
      const response = await axios.get(url);
      if (response.data.predictions) {
        setOptions(
          response.data.predictions.map((prediction) => ({
            label: prediction.description,
            place_id: prediction.place_id,
          }))
        );
      }
    } catch (error) {
      console.error("Error fetching locations:", error);
    }
  };

  // Fetch lat/lng for a selected place_id using API_URL
  const fetchLatLng = async (placeId) => {
    const url = `${API_URL}g/place-details?place_id=${placeId}`;
    try {
      const response = await axios.get(url);
      const data = response.data;
      if (data.result) {
        const addressComponents = data.result.address_components;
        let country = "",
          state = "",
          city = "",
          pincode = "";

        for (const component of addressComponents) {
          if (component.types.includes("country")) {
            country = component.long_name;
          }
          if (component.types.includes("administrative_area_level_1")) {
            state = component.long_name;
          }
          if (component.types.includes("locality")) {
            city = component.long_name;
          }
          if (component.types.includes("postal_code")) {
            pincode = component.long_name;
          }
        }

        const location = data.result.geometry.location;
        setLocationData({
          name: data.result.name,
          lat: location.lat,
          lng: location.lng,
          country: country,
          state: state,
          city: city,
          pincode: pincode,
        });

        onChange({
          name: data.result.name,
          lat: location.lat,
          lng: location.lng,
          country: country,
          state: state,
          city: city,
          pincode: pincode,
        });
      }
    } catch (error) {
      console.error("Error fetching lat/lng:", error);
    }
  };

  // Handle input change
  const debounce = (func, wait) => {
    let timeout;
    return function (...args) {
      const context = this;
      const later = function () {
        timeout = null;
        func.apply(context, args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  };

  const handleInputChange = (e) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    if (newQuery.length > 2) {
      debounce(fetchLocations(newQuery), 500);
    }
  };

  // Handle the selection of an option
  const handleOptionClick = (option) => {
    fetchLatLng(option.place_id);
    setQuery(option.label);
    setIsOpen(false);
  };

  // Close the dropdown if the user clicks outside of it
  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {label && (
        <label
          htmlFor={id}
          className="block text-[14px] leading-[21px] font-medium pb-1"
        >
          {label}
        </label>
      )}

      {/* Search Input */}
      <div
        className={cx(
          "block w-full border border-[#CCCCCC] rounded-lg px-3 py-3 text-[12px] md:text-[16px] text-[#1C1B1D] leading-[19px] bg-white focus:outline-none font-medium focus:ring-2 focus:ring-[#141414] appearance-none transition cursor-pointer",
          { "ring-1 ring-[#141414]": isOpen }
        )}
        onClick={() => {
          if(!disabled){
            setIsOpen(true)
          }
        }}
      >
        <div className="flex justify-between items-center">
          {value || <span className="text-gray-500">Search location</span>}

          <div
            className={cx("transition-all duration-150 ease-in-out", {
              "rotate-180": isOpen,
            })}
          >
            <DownArrow />
          </div>
        </div>
      </div>
      <div className="h-2">
        {locationData && (
          <div className="mt-2 text-[12px] md:text-[14px] text-gray-600">
            <div className="flex flex-wrap gap-2">
              {locationData.city && <span>{locationData.city},</span>}
              {locationData.state && <span>{locationData.state},</span>}
              {locationData.country && <span>{locationData.country}</span>}
              {locationData.pincode && <span>- {locationData.pincode}</span>}
            </div>
          </div>
        )}
      </div>

      {/* Dropdown List */}
      {isOpen && (
        <div className="absolute z-10 -mt-[10px] w-full bg-white border border-[#141414] rounded-lg shadow-lg max-h-[214px] overflow-y-auto">
          <div className=" border-b  w-[90%] mx-auto mt-1 rounded-md flex items-center focus:border-black">
            <img src={searchIcon} alt="search" className="w-6 h-6" />
          <input
            type="text"
            placeholder="Type to Search..."
            className="w-full px-4 py-2 outline-none "
            value={query}
            onChange={handleInputChange}
          />
          </div>
          {options.map((option, index) => (
            <div
              key={index}
              className={cx(
                "px-3 py-2 md:py-3 text-[12px]  md:text-[14px] line-clamp-1 text-[#292929] leading-[19px] hover:bg-[#E0E0E0] cursor-pointer",
                {
                  "border-b border-gray-300": index !== options.length - 1,
                }
              )}
              onClick={() => handleOptionClick(option)}
            >
              <span className="line-clamp-1">{option.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Dropdown Icon */}
      {/* <div className="absolute inset-y-0 right-3 -top-1 flex items-center pointer-events-none">
				
			</div> */}
    </div>
  );
};

export default SelectInputDynLocation;
