import React from 'react';

const ArrowIcon = ({ width = "17", height = "11", color = "black" }) => {
  return (
    <div>
      <svg
        width={width}
        height={height}
        viewBox="0 0 17 11"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M1 5.5H16M16 5.5L12 1.5M16 5.5L12 9.5"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default ArrowIcon;
