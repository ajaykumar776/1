/*************  ✨ Windsurf Command 🌟  *************/
import React, { useState, useRef, useEffect } from "react";
import cx from "classnames";
import DownArrow from "../../assets/IconComponents/DownArrow";

const SelectInput = ({
  label,
  id,
  options,
  value,
  onChange,
  required,
  placeholder = "Select an option",
  className,
  error,
  disabled = false,
  placement = "bottom"
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setSelectedValue(value);
  }, [value]);

  const handleOptionClick = (option) => {
    setSelectedValue(option.value);
    onChange({ target: { value: option.value } });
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
          className="block text-[14px] leading-[21px] text-left font-medium pb-1"
        >
          {label}   {required && (
            <span className="text-red-500">*</span>
          )}
        </label>
      )}

      <div
        className={cx(
          ` w-full border border-[#B8B8B8] text-left flex justify-between items-center rounded-lg px-3 py-2 text-[12px] md:text-[14px] text-[#1C1B1D] leading-[19px] bg-white focus:outline-none font-medium focus:ring-2 focus:ring-[#141414] appearance-none transition cursor-pointer ${className}`,
          {
            "border-[#FF0000]": error,
            "ring-1 ring-[#141414]": isOpen,
          }
        )}
        onClick={() => {
          if(!disabled){
            setIsOpen(!isOpen)
          }
        }} 
      >
        <div>
          {selectedValue ? (
            options.find((option) => option.value === selectedValue)?.label
          ) : (
            <span className="text-[#B8B8B8]">{placeholder}</span>
          )}
        </div>

        <div
          className={cx("transition-all duration-150 ease-in-out", {
            "rotate-180": isOpen,
          })}
        >
          <DownArrow  />
        </div>
      </div>

      {isOpen && (
        <div className={"absolute z-50 mt-2 w-full bg-white border border-[#141414] rounded-lg shadow-lg max-h-[200px] overflow-y-scroll " + (placement === 'top' ? "h-[200px] -mt-[245px]" : "" )}>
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

      {error && <p className="text-red-500 text-xs mt-1 text-left">{error}</p>}
    </div>
  );
};

export default SelectInput;

// Example:
// const options = [
//   { value: 'option1', label: 'Option 1' },
//   { value: 'option2', label: 'Option 2' },
//   { value: 'option3', label: 'Option 3' },
// ]
//
// const [selectedValue, setSelectedValue] = useState('')
//
// <SelectInput
//   label="Select an option"
//   id="select-input"
//   options={options}
//   value={selectedValue}
//   onChange={setSelectedValue}
//   required
//   placeholder="Select an option"
//   className="w-full"
//   error="This field is required"
// />

/*******  cab0c975-b290-4d7f-9007-21d09917b1c2  *******/