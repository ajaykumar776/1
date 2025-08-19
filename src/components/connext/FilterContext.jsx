import React, { useState, useRef, useEffect } from "react";
import cx from "classnames";
import DownArrow from "../../assets/IconComponents/DownArrow";
import searchIcon from "../../assets/icons/searchIcon.svg";

const FilterContext = ({
  options,
  value,
  onChange,
  
  className,
  error,
  placeholder = " Search Here",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValues, setSelectedValues] = useState(value);
  const dropdownRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setSelectedValues(value);
  }, [value]);

  const handleOptionClick = (option) => {
    const newSelectedValues = [...selectedValues];
    const index = newSelectedValues.indexOf(option.value);
    if (index === -1) {
      newSelectedValues.push(option.value);
    } else {
      newSelectedValues.splice(index, 1);
    }
    setSelectedValues(newSelectedValues);
    onChange({ target: { value: newSelectedValues } });
  };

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

  const handelReset = () => {
    setSelectedValues([]);
    onChange({ target: { value: [] } });
    setIsOpen(false);
  };

  const filteredOptions = options?.filter(
    (option) =>
      typeof option?.label === "string" &&
      option?.label?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  // values
  const handelResult = () => {
    setIsOpen(false);
  };

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        className={cx(
          `  border border-[#B8B8B8] flex justify-between w-[100px] text-left rounded-full px-3 py-2 text-[12px] md:text-[14px] text-[#1C1B1D] leading-[19px] bg-white focus:outline-none font-medium focus:ring-2 focus:ring-[#141414] appearance-none transition cursor-pointer ${className}`,
          {
            "border-[#FF0000]": error,
            "ring-1 ring-[#141414]": isOpen,
          }
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center">
          {placeholder}{" "}
          {selectedValues?.length > 0 && (
            <span className="px-1">({selectedValues?.length}) </span>
          )}
        </div>

        <DownArrow className="text-[#B8B8B8]" />
      </div>

      {isOpen && (
        <div className="absolute z-50 mt-2 mx-auto bg-white border border-[#141414] rounded-lg w-[300px] shadow-lg p-2 ">
          <div onClick={() => setIsOpen(false)} className="flex justify-end">
            X
          </div>
          <div className="border border-[#E0E0E0] h-[45px] p-3 flex items-center  rounded-[8px] w-full bg-white ">
            <img
              src={searchIcon}
              alt="search icon"
              className="object-contain w-4 h-4 mr-3"
            />
            <input
              placeholder={placeholder}
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className=" w-full text-[12px] md:text-[14px] outline-none bg-transparent leading-[24px] font-normal"
            />
          </div>
          <div className="max-h-[250px] overflow-y-auto">
            {filteredOptions?.map((option, index) => (
              <div
                key={index}
               onClick={() => handleOptionClick(option)}
                className={cx(
                  "px-3 py-2 md:py-3 text-[12px] md:text-[14px] text-[#292929] leading-[14px] hover:bg-[#E0E0E0] cursor-pointer flex items-center",
                  { "border-b border-gray-300": index !== options.length - 1 }
                )}
              >
                <input
                  type="checkbox"
                  checked={selectedValues.includes(option.value)}
                  onChange={() => handleOptionClick(option)}
                  className="mr-2 w-4 h-4 "
                />
                <div className="flex-1 text-left ml-2 line-clamp-1">
                  {option.label}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center bg-white  border-t py-2">
            <div>
              <input
                type="checkbox"
                checked={selectedValues.length === options.length}
                onChange={(e) => {
                  if (e.target.checked) {
                    const allValues = options.map((opt) => opt.value);
                    setSelectedValues(allValues);
                    onChange({ target: { value: allValues } });
                  } else {
                    setSelectedValues([]);
                    onChange({ target: { value: [] } });
                  }
                }}
              />{" "}
              All
            </div>
            <div className="flex gap-2 justify-end ">
              <div
                className="text-base font-medium px-3 py-1 cursor-pointer "
                onClick={() => {
                  setSelectedValues([]);
                  onChange({ target: { value: [] } });
                }}
              >
                Reset
              </div>
              <div
                onClick={handelResult}
                className="text-base font-medium px-3 py-1 rounded-full bg-[#FFD763] "
              >
                Show Result
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterContext;
