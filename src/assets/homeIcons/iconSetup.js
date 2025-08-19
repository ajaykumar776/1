import React from "react";

export const ChatIcon = ({ isActive = false }) => {
  return (
    <div className="w-5 h-5">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
        viewBox="0 0 20 20"
        fill="none"
      >
        <path
          d="M7.08334 15.8333H6.66667C3.33334 15.8333 1.66667 15 1.66667 10.8333V6.66667C1.66667 3.33334 3.33334 1.66667 6.66667 1.66667H13.3333C16.6667 1.66667 18.3333 3.33334 18.3333 6.66667V10.8333C18.3333 14.1667 16.6667 15.8333 13.3333 15.8333H12.9167C12.6583 15.8333 12.4083 15.9583 12.25 16.1667L11 17.8333C10.45 18.5667 9.55001 18.5667 9.00001 17.8333L7.75001 16.1667C7.61667 15.9833 7.30834 15.8333 7.08334 15.8333Z"
          stroke={isActive ? "#fff" : "#3D3D3D"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.83333 6.66667H14.1667"
          stroke={isActive ? "#fff" : "#3D3D3D"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.83333 10.8333H10.8333"
          stroke={isActive ? "#fff" : "#3D3D3D"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};




export const NotificationIcon = ({ isActive = false }) => {
  return (
    <div className="w-6 h-6">
      {" "}
      {/* Adjust the size here */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
        viewBox="0 0 24 25"
        fill="none"
      >
        <path
          d="M12.02 2.5C8.33999 2.5 5.35999 5.48 5.35999 9.16V11.26C5.35999 11.94 5.07999 12.96 4.72999 13.54L3.45999 15.66C2.67999 16.97 3.21999 18.43 4.65999 18.91C9.43999 20.5 14.61 20.5 19.39 18.91C20.74 18.46 21.32 16.88 20.59 15.66L19.32 13.54C18.97 12.96 18.69 11.93 18.69 11.26V9.16C18.68 5.5 15.68 2.5 12.02 2.5Z"
            stroke={isActive ? "#fff" : "#3D3D3D"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
        />
        <path
          d="M15.33 19.32C15.33 21.15 13.83 22.65 12 22.65C11.09 22.65 10.25 22.27 9.65001 21.67C9.05001 21.07 8.67001 20.23 8.67001 19.32"
           stroke={isActive ? "#fff" : "#3D3D3D"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
        />
      </svg>
    </div>
  );
};

export const HomeIcon = ({ isActive = false }) => {
  return (
    <div>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9.02 2.82258L3.63 7.02258C2.73 7.72258 2 9.21258 2 10.3426V17.7526C2 20.0726 3.89 21.9726 6.21 21.9726H17.79C20.11 21.9726 22 20.0726 22 17.7626V10.4826C22 9.27258 21.19 7.72258 20.2 7.03258L14.02 2.70258C12.62 1.72258 10.37 1.77258 9.02 2.82258Z"
          fill="#ffffff"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 17.9727V14.9727"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const GrowthIcon = ({ isActive = false }) => {
  return (
    <div>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M21.66 10.44L20.68 14.62C19.84 18.23 18.18 19.69 15.06 19.39C14.56 19.35 14.02 19.26 13.44 19.12L11.76 18.72C7.59 17.73 6.3 15.67 7.28 11.49L8.26 7.30001C8.46 6.45001 8.7 5.71001 9 5.10001C10.17 2.68001 12.16 2.03001 15.5 2.82001L17.17 3.21001C21.36 4.19001 22.64 6.26001 21.66 10.44Z"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.06 19.39C14.44 19.81 13.66 20.16 12.71 20.47L11.13 20.99C7.15998 22.27 5.06997 21.2 3.77997 17.23L2.49997 13.28C1.21997 9.31001 2.27997 7.21001 6.24997 5.93001L7.82997 5.41001C8.23997 5.28001 8.62997 5.17001 8.99997 5.10001C8.69997 5.71001 8.45997 6.45001 8.25997 7.30001L7.27997 11.49C6.29997 15.67 7.58998 17.73 11.76 18.72L13.44 19.12C14.02 19.26 14.56 19.35 15.06 19.39Z"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.64 8.53L17.49 9.76"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.66 12.4L14.56 13.14"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const ContextIcon = ({ isActive = false }) => {
  return (
    <div>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12.1441 12C12.0541 11.991 11.9459 11.991 11.8468 12C9.7027 11.9278 8 10.1691 8 8.00451C8 5.79481 9.78378 4 12 4C14.2072 4 16 5.79481 16 8.00451C15.991 10.1691 14.2883 11.9278 12.1441 12Z"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.1074 6C19.7107 6 21 7.34571 21 9C21 10.62 19.7603 11.94 18.2149 12C18.1488 11.9914 18.0744 11.9914 18 12"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.59677 15.1142C5.46774 16.4294 5.46774 18.5726 7.59677 19.8797C10.0161 21.3734 13.9839 21.3734 16.4032 19.8797C18.5323 18.5645 18.5323 16.4213 16.4032 15.1142C13.9927 13.6286 10.0249 13.6286 7.59677 15.1142Z"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 20C20.4601 19.85 20.8946 19.56 21.2524 19.13C22.2492 17.96 22.2492 16.03 21.2524 14.86C20.901 14.44 20.4728 14.16 20.0192 14"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 20C3.53994 19.85 3.10543 19.56 2.7476 19.13C1.7508 17.96 1.7508 16.03 2.7476 14.86C3.09904 14.44 3.52716 14.16 3.98083 14"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.89256 6C4.28926 6 3 7.34571 3 9C3 10.62 4.23967 11.94 5.78512 12C5.85124 11.9914 5.92562 11.9914 6 12"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const BazzarIcon = ({ isActive = false }) => {
  return (
    <div>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.01001 11.22V15.71C3.01001 20.2 4.81001 22 9.30001 22H14.69C19.18 22 20.98 20.2 20.98 15.71V11.22"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 12C13.83 12 15.18 10.51 15 8.68L14.34 2H9.66999L8.99999 8.68C8.81999 10.51 10.17 12 12 12Z"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.31 12C20.33 12 21.81 10.36 21.61 8.35L21.33 5.6C20.97 3 19.97 2 17.35 2H14.3L15 9.01C15.17 10.66 16.66 12 18.31 12Z"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.64 12C7.29 12 8.78 10.66 8.94 9.01L9.16 6.8L9.64001 2H6.59C3.97001 2 2.97 3 2.61 5.6L2.34 8.35C2.14 10.36 3.62 12 5.64 12Z"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 17C10.33 17 9.5 17.83 9.5 19.5V22H14.5V19.5C14.5 17.83 13.67 17 12 17Z"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const PaceIcon = ({ isActive = false }) => {
  return (
    <div>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10.05 2.52997L4.03002 6.45997C2.10002 7.71997 2.10002 10.54 4.03002 11.8L10.05 15.73C11.13 16.44 12.91 16.44 13.99 15.73L19.98 11.8C21.9 10.54 21.9 7.72997 19.98 6.46997L13.99 2.53997C12.91 1.81997 11.13 1.81997 10.05 2.52997Z"
          fill="white"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.63 13.08L5.62 17.77C5.62 19.04 6.6 20.4 7.8 20.8L10.99 21.86C11.54 22.04 12.45 22.04 13.01 21.86L16.2 20.8C17.4 20.4 18.38 19.04 18.38 17.77V13.13"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21.4 15V9"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const ExperiencesIcon = ({ isActive = false }) => {
  return (
    <div>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M19 9C19 10.45 18.57 11.78 17.83 12.89C16.75 14.49 15.04 15.62 13.05 15.91C12.71 15.97 12.36 16 12 16C11.64 16 11.29 15.97 10.95 15.91C8.96 15.62 7.25 14.49 6.17 12.89C5.43 11.78 5 10.45 5 9C5 5.13 8.13 2 12 2C15.87 2 19 5.13 19 9Z"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21.25 18.47L19.6 18.86C19.23 18.95 18.94 19.23 18.86 19.6L18.51 21.07C18.32 21.87 17.3 22.11 16.77 21.48L12 16L7.23002 21.49C6.70002 22.12 5.68002 21.88 5.49002 21.08L5.14002 19.61C5.05002 19.24 4.76002 18.95 4.40002 18.87L2.75002 18.48C1.99002 18.3 1.72002 17.35 2.27002 16.8L6.17002 12.9C7.25002 14.5 8.96002 15.63 10.95 15.92C11.29 15.98 11.64 16.01 12 16.01C12.36 16.01 12.71 15.98 13.05 15.92C15.04 15.63 16.75 14.5 17.83 12.9L21.73 16.8C22.28 17.34 22.01 18.29 21.25 18.47Z"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.58 5.98L13.17 7.15999C13.25 7.31999 13.46 7.48 13.65 7.51L14.72 7.68999C15.4 7.79999 15.56 8.3 15.07 8.79L14.24 9.61998C14.1 9.75998 14.02 10.03 14.07 10.23L14.31 11.26C14.5 12.07 14.07 12.39 13.35 11.96L12.35 11.37C12.17 11.26 11.87 11.26 11.69 11.37L10.69 11.96C9.96997 12.38 9.53997 12.07 9.72997 11.26L9.96997 10.23C10.01 10.04 9.93997 9.75998 9.79997 9.61998L8.96997 8.79C8.47997 8.3 8.63997 7.80999 9.31997 7.68999L10.39 7.51C10.57 7.48 10.78 7.31999 10.86 7.15999L11.45 5.98C11.74 5.34 12.26 5.34 12.58 5.98Z"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const MagazineIcon = ({ isActive = false }) => {
  return (
    <div>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M22 16.74V4.67001C22 3.47001 21.02 2.58001 19.83 2.68001H19.77C17.67 2.86001 14.48 3.93001 12.7 5.05001L12.53 5.16001C12.24 5.34001 11.76 5.34001 11.47 5.16001L11.22 5.01001C9.44 3.90001 6.26 2.84001 4.16 2.67001C2.97 2.57001 2 3.47001 2 4.66001V16.74C2 17.7 2.78 18.6 3.74 18.72L4.03 18.76C6.2 19.05 9.55 20.15 11.47 21.2L11.51 21.22C11.78 21.37 12.21 21.37 12.47 21.22C14.39 20.16 17.75 19.05 19.93 18.76L20.26 18.72C21.22 18.6 22 17.7 22 16.74Z"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 5.48999V20.49"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.75 8.48999H5.5"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 11.49H5.5"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const HomeIconMba = ({ isActive = false }) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="0.75"
        y="0.75"
        width="5.88462"
        height="5.88462"
        rx="1.25"
        stroke={isActive ? "#141414" : "#646259"}
        strokeWidth="1.5"
      />
      <rect
        x="0.75"
        y="9.36539"
        width="5.88462"
        height="5.88462"
        rx="1.25"
        stroke={isActive ? "#141414" : "#646259"}
        strokeWidth="1.5"
      />
      <rect
        x="9.36539"
        y="0.75"
        width="5.88462"
        height="5.88462"
        rx="1.25"
        stroke={isActive ? "#141414" : "#646259"}
        strokeWidth="1.5"
      />
      <rect
        x="9.36539"
        y="9.36539"
        width="5.88462"
        height="5.88462"
        rx="1.25"
        stroke={isActive ? "#141414" : "#646259"}
        strokeWidth="1.5"
      />
    </svg>
  );
};

export const MBACommutity = ({ isActive = false }) => {
  const strokeColor = isActive ? "#141414" : "#8F8F8F"; // Active and inactive stroke colors
  const fillColor = isActive ? "#141414" : "#8F8F8F"; // Active and inactive fill colors

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.5001 18.9583H7.50013C6.40013 18.9583 5.48347 18.85 4.70847 18.6167C4.42513 18.5333 4.2418 18.2583 4.25846 17.9667C4.4668 15.475 6.9918 13.5166 10.0001 13.5166C13.0085 13.5166 15.5251 15.4667 15.7418 17.9667C15.7668 18.2667 15.5835 18.5333 15.2918 18.6167C14.5168 18.85 13.6001 18.9583 12.5001 18.9583ZM5.60013 17.55C6.15013 17.6583 6.77513 17.7083 7.50013 17.7083H12.5001C13.2251 17.7083 13.8501 17.6583 14.4001 17.55C13.9585 15.95 12.1335 14.7666 10.0001 14.7666C7.8668 14.7666 6.0418 15.95 5.60013 17.55Z"
        fill={fillColor}
      />
      <path
        d="M12.5 1.66666H7.49999C3.33332 1.66666 1.66666 3.33332 1.66666 7.49999V12.5C1.66666 15.65 2.61666 17.375 4.88332 18.0167C5.06666 15.85 7.29166 14.1416 9.99999 14.1416C12.7083 14.1416 14.9333 15.85 15.1167 18.0167C17.3833 17.375 18.3333 15.65 18.3333 12.5V7.49999C18.3333 3.33332 16.6667 1.66666 12.5 1.66666ZM9.99999 11.8083C8.34999 11.8083 7.01665 10.4667 7.01665 8.81667C7.01665 7.16667 8.34999 5.83332 9.99999 5.83332C11.65 5.83332 12.9833 7.16667 12.9833 8.81667C12.9833 10.4667 11.65 11.8083 9.99999 11.8083Z"
        stroke={strokeColor}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.99994 12.4333C8.00827 12.4333 6.3916 10.8084 6.3916 8.81669C6.3916 6.82502 8.00827 5.20834 9.99994 5.20834C11.9916 5.20834 13.6083 6.82502 13.6083 8.81669C13.6083 10.8084 11.9916 12.4333 9.99994 12.4333ZM9.99994 6.45834C8.69994 6.45834 7.6416 7.51669 7.6416 8.81669C7.6416 10.125 8.69994 11.1833 9.99994 11.1833C11.2999 11.1833 12.3583 10.125 12.3583 8.81669C12.3583 7.51669 11.2999 6.45834 9.99994 6.45834Z"
        fill={fillColor}
      />
    </svg>
  );
};

export const SessionsIcon = ({ isActive = false }) => {
  return (
    <div>
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="0.78125"
          y="3.30469"
          width="13.3901"
          height="13.3901"
          rx="3"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
        />
        <path
          d="M14.2035 10.0981L14.2032 8.91136C14.2032 8.58095 14.3663 8.27184 14.6391 8.08545L17.6771 6.00987C18.3409 5.5564 19.2412 6.03171 19.2412 6.83556V13.164C19.2412 13.9678 18.3409 14.4431 17.6771 13.9897L14.6391 11.9141C14.3663 11.7277 14.2032 11.4186 14.2033 11.0881L14.2035 10.0981Z"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
        />
        <path
          d="M5.52344 9.99805H9.41983"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M7.46875 11.9472L7.46875 8.05078"
          stroke={isActive ? "#141414" : "#646259"}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export const CaseFileIcon = ({ isActive = false }) => {
  return (
    <div>
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12.5 18.9583H7.49999C2.97499 18.9583 1.04166 17.025 1.04166 12.5V7.49999C1.04166 2.97499 2.97499 1.04166 7.49999 1.04166H11.6667C12.0083 1.04166 12.2917 1.32499 12.2917 1.66666C12.2917 2.00832 12.0083 2.29166 11.6667 2.29166H7.49999C3.65832 2.29166 2.29166 3.65832 2.29166 7.49999V12.5C2.29166 16.3417 3.65832 17.7083 7.49999 17.7083H12.5C16.3417 17.7083 17.7083 16.3417 17.7083 12.5V8.33332C17.7083 7.99166 17.9917 7.70832 18.3333 7.70832C18.675 7.70832 18.9583 7.99166 18.9583 8.33332V12.5C18.9583 17.025 17.025 18.9583 12.5 18.9583Z"
          fill={isActive ? "#141414" : "#646259"}

        />
        <path
          d="M18.3333 8.95831H15C12.15 8.95831 11.0417 7.84998 11.0417 4.99998V1.66665C11.0417 1.41665 11.1917 1.18331 11.425 1.09165C11.6583 0.991647 11.925 1.04998 12.1083 1.22498L18.775 7.89165C18.95 8.06665 19.0083 8.34165 18.9083 8.57498C18.8083 8.80831 18.5833 8.95831 18.3333 8.95831ZM12.2917 3.17498V4.99998C12.2917 7.14998 12.85 7.70831 15 7.70831H16.825L12.2917 3.17498Z"
          fill={isActive ? "#141414" : "#646259"}

        />
        <path
          d="M10.8333 11.4583H5.83334C5.49168 11.4583 5.20834 11.175 5.20834 10.8333C5.20834 10.4917 5.49168 10.2083 5.83334 10.2083H10.8333C11.175 10.2083 11.4583 10.4917 11.4583 10.8333C11.4583 11.175 11.175 11.4583 10.8333 11.4583Z"
          fill={isActive ? "#141414" : "#646259"}

        />
        <path
          d="M9.16668 14.7917H5.83334C5.49168 14.7917 5.20834 14.5083 5.20834 14.1667C5.20834 13.825 5.49168 13.5417 5.83334 13.5417H9.16668C9.50834 13.5417 9.79168 13.825 9.79168 14.1667C9.79168 14.5083 9.50834 14.7917 9.16668 14.7917Z"
          fill={isActive ? "#141414" : "#646259"}

        />
      </svg>
    </div>
  );
};

export const BackIcon = ({ isActive = false }) => {
  return (
    <div>
     <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.5 16.6L7.06667 11.1667C6.425 10.525 6.425 9.47499 7.06667 8.83333L12.5 3.39999" stroke="#A3A3A3" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
</svg>

    </div>
  );
};

