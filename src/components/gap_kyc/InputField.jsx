import React from "react";
import classNames from "classnames";

const InputField = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  rows = 1,
}) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-left  text-sm font-medium mb-1">
          {label} {required && <span className="text-red-700">*</span>}
        </label>
      )}
      {rows === 1 ? (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={classNames(
            "w-full p-2 border rounded-md focus:ring-0 outline-none transition text-sm",
            {
              "border-gray-300 focus:ring-black-500 focus:border-black-500":
                !error,
              "border-red-500 focus:ring-red-500 focus:border-red-300": error,
            }
          )}
        />
      ) : (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={classNames(
            "w-full p-2 border rounded-md focus:ring-0 outline-none transition",
            {
              "border-gray-300 focus:ring-black-500 focus:border-black-500":
                !error,
              "border-red-500 focus:ring-red-500 focus:border-red-300": error,
            }
          )}
          rows={rows}
        />
      )}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default InputField;
