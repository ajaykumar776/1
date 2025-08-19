import React from "react";

const TicketIcon = ({ size = 20, color = "white" }) => {

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.9987 8.33366C12.9987 7.41366 13.7454 6.66699 14.6654 6.66699V6.00033C14.6654 3.33366 13.9987 2.66699 11.332 2.66699H4.66536C1.9987 2.66699 1.33203 3.33366 1.33203 6.00033V6.33366C2.25203 6.33366 2.9987 7.08033 2.9987 8.00033C2.9987 8.92033 2.25203 9.66699 1.33203 9.66699V10.0003C1.33203 12.667 1.9987 13.3337 4.66536 13.3337H11.332C13.9987 13.3337 14.6654 12.667 14.6654 10.0003C13.7454 10.0003 12.9987 9.25366 12.9987 8.33366Z"
        stroke={color}
       strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.66797 2.66699L6.66797 13.3337"
        stroke={color}
       strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="3.33 3.33"
      />
    </svg>
  );
};

export default TicketIcon;
