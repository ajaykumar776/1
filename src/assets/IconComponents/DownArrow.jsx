import React from "react";



const DownArrow = ({ size = "w-5 h-5", color = "white", className = "" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`${size} ${color} ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 9l-7 7-7-7"
      />
    </svg>
  );
};



export default DownArrow;
