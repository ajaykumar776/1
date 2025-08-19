import React, { useState, useRef, useEffect, use } from "react";
import cx from "classnames";
import DownArrow from "../../assets/IconComponents/DownArrow";

/**
 * Example:
 * const options = [
 *  { value: 'option1', label: 'Option 1' },
 *  { value: 'option2', label: 'Option 2' },
 *  { value: 'option3', label: 'Option 3' },
 * ]
 *
 * const [selectedValues, setSelectedValues] = useState([])
 *
 * <MultiSelect
 *  options={options}
 *  onChange={setSelectedValues}
 *  value={selectedValues}
 * />
 */

const MultiSelect = ({
  options,
  onChange,
  value: selectedValues = [],
  label = "",
  required = false,
  visibleItems = 1,
  disabled = false,
  placement = "bottom",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  let addItem = 4;

  const handleSelect = (option) => {
    selectedValues = selectedValues?.filter((value) =>
      options.some((option) => option?.value === value)
    );
    const newSelectedValues = selectedValues?.includes(option?.value)
      ? selectedValues?.filter((value) => value !== option?.value)
      : [...selectedValues, option?.value];

    onChange(newSelectedValues);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef?.current && !dropdownRef?.current?.contains(event.target)) {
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
        <label className="block text-[14px] leading-[21px] text-left font-medium pb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <button
        type="button"
        className={cx(
          "flex items-center justify-between w-full px-4 py-2 h-12 overflow-x-scroll border border-gray-300 rounded-lg",
          {
            "focus:outline-none focus:ring-1 focus:ring-[#141414]": !disabled,
            "outline-none": disabled,
          }
        )}
        onClick={() => {
          if (!disabled) {
            setIsOpen(!isOpen);
          }
        }}
      >
        <div className="flex flex-wrap gap-2 items-center shrink-0">
          {selectedValues?.length > 0 ? (
            <>
              {selectedValues?.slice(0, visibleItems).map((value) => (
                <div
                  key={value}
                  className="flex items-center px-3 py-1 text-[14px] text-[#1C1B1D]  bg-[#F5F5F5] rounded-full"
                >
                  <span className="mr-2">
                    {options?.find((option) => option.value === value)?.label}
                  </span>
                  <span
                    className="text-black-500 hover:text-black"
                    onClick={(e) => {
                      if (!disabled) {
                        e.stopPropagation();
                        handleSelect(
                          options?.find((option) => option.value === value)
                        );
                      }
                    }}
                  >
                    &times;
                  </span>
                </div>
              ))}
              {selectedValues?.length > visibleItems && (
                <div className="flex items-center px-3 py-1 text-[14px] text-[#1C1B1D]  bg-[#F5F5F5] rounded-full">
                  <span className="mr-2">
                    +{selectedValues?.length - visibleItems}
                  </span>
                </div>
              )}
            </>
          ) : (
            <span className="text-gray-500 text-sm">Select options</span>
          )}
        </div>
        <DownArrow />
      </button>

      {isOpen && (
        <div
          className={
            "absolute z-50 mt-2 w-full bg-white border border-[#CCCCCC] overflow-hidden rounded-lg shadow-lg focus:outline-none focus:ring-1 focus:ring-[#141414] " +
            (placement == "top" ? "-mt-[205px]" : "")
          }
        >
          <ul
            className={
              "max-h-[150px] overflow-y-auto" +
              (placement == "top" ? "h-[150px]" : "")
            }
          >
            {options?.map((option) => (
              <li
                key={option.value}
                className={cx(
                  "px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer flex justify-between border-l",
                  selectedValues?.includes(option.value) && "bg-gray-200"
                )}
                onClick={() => handleSelect(option)}
              >
                <span>{option.label}</span>
                <input
                  type="checkbox"
                  checked={selectedValues?.includes(option.value)}
                  onChange={() => handleSelect(option)}
                  className="mr-2 w-[20px] h-[20px] border border-[#A3A3A3] rounded-md bg-white checked:bg-black checked:before:content-['✓'] checked:before:text-white checked:before:absolute checked:before:-top-0.5    checked:before:left-1 focus:outline-none appearance-none relative"
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default MultiSelect;
