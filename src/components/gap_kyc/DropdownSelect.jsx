import React, { useState, useRef, useEffect } from "react";
import cx from "classnames";
import DownArrow from "../../assets/IconComponents/DownArrow";

const DropdownSelect = ({
  label,
  id,
  options,
  value,
  onChange,
  required,
  placeholder = "Select an option",
  className,
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setSelectedValue(value);
  }, [value]);

  const handleOptionClick = (option) => {
    setSelectedValue(option.value);
    onChange({ target: { name: id, value: option.value } });
    setIsOpen(false);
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

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {label && (
        <label
          htmlFor={id}
          className="block text-[14px] leading-[21px] font-medium pb-1"
        >
          {label} {required && <span className="text-red-700">*</span>}
        </label>
      )}

      <div
        className={cx(
          "w-full p-2 border rounded-md focus:ring-0 outline-none transition relative",
          {
            "border-gray-300 focus:ring-black-500 focus:border-black-500":
              !error,
            "border-red-500 focus:ring-red-500 focus:border-red-300": error,
          }
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedValue ? (
          options.find((option) => option.value === selectedValue)?.label
        ) : (
          <span className="text-[#B8B8B8]">{placeholder}</span>
        )}

        <DownArrow className="text-[#B8B8B8] absolute top-2 right-3 " />
      </div>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-full bg-white border border-[#141414] rounded-lg shadow-lg max-h-[200px] overflow-y-auto">
          {options.map((option, index) => (
            <div
              key={index}
              className={cx(
                "px-3 py-2 md:py-3 text-[12px] md:text-[14px] text-[#292929] leading-[14px] hover:bg-[#E0E0E0] cursor-pointer",
                { "border-b border-gray-300": index !== options.length - 1 }
              )}
              onClick={() => handleOptionClick(option)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}

      {/* {error && <p className="text-red-500 text-sm mt-1">{error}</p>} */}
    </div>
  );
};

export default DropdownSelect;
