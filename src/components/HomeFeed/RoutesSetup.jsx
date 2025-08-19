import React from "react";
import searchIcon from "../../assets/icons/searchIcon.svg";
import { Link } from "react-router-dom";
import DownArrow from "../../assets/IconComponents/DownArrow";
import crossSy from "../../assets/icons/close.png";

const getRouteContent = (
  currentPath,
  state,
  c_user,
  searchQuery,
  handleSearchChange,
  setSearchQuery,
  setSearchInput
) => {
  if (currentPath === "/chat") {
    return renderRouteLabel({
      label: "Chat",
      isBackLink: true,
      routePath: "/home",
    });
  }

  if (currentPath === "/growth") {
    return renderRouteLabel({ label: "Growth" });
  }

  if (currentPath === "/growth/resourceview") {
    return renderRouteLabel({
      label: state?.title || "Resource View",
      isBackLink: true,
      routePath: "/growth#my-resources",
    });
  }

  if (currentPath === "/growth/allresource") {
    return renderRouteLabel({ label: "All Resources", isBackLink: true });
  }

  if (currentPath === "/bazaar") {
    return renderRouteLabel({ label: "Bazaar" });
  }

  if (
    currentPath === "/growth/started-program" ||
    currentPath === "/growth/program-overview"
  ) {
    return renderRouteLabel({
      label: state?.program?.title || "Growth",
      isBackLink: true,
    });
  }

  if (currentPath.startsWith("/bazaar/service-details/")) {
    return renderRouteLabel({
      label: state?.title || "Accounting and Tax Filing",
      isBackLink: true,
    });
  }

  if (currentPath.startsWith("/event-details")) {
    return renderRouteLabel({
      label: "Event Details",
      isBackLink: true,
    });
  }

  if (currentPath === "/connext" || currentPath === "/proficorn") {
    return (
      <div className="w-full">
        <div className="md:hidden text-left">
          {/* <div className="text-[20px] leading-[20px] text-[#141414] font-normal">
              Welcome <span className="hidden lg:inline">to QL One,</span>{" "}
              <span className="font-semibold capitalize">{c_user?.fname} !</span>
            </div> */}

          {renderRouteLabel({ label: (  "Connext") })}
        </div>
        <div className="flex items-center ml-3">
          <div className="border border-[#E0E0E0] h-[45px] p-4 hidden md:flex items-center rounded-xl w-[80%]">
            <img
              src={searchIcon}
              alt="search icon"
              className="object-contain w-5 h-5 mr-3"
            />
            <input
              placeholder="Search by name, location, industry, sub-industry..."
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full text-[12px] md:text-[14px] outline-none bg-transparent leading-[24px] font-normal"
            />

            {searchQuery && (
              <img
                src={crossSy}
                alt="crossSy"
                className="w-5 h-5 cursor-pointer"
                onClick={() => {
                  setSearchQuery("");
                  setSearchInput("");
                }}
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  // Default fallback
  return (
    <div className=" text-base md:text-[20px] leading-[20px] text-[#141414] font-normal line-clamp-1 text-left">
      Welcome <span className="hidden lg:inline">to QL One,</span>{" "}
      <span className="font-semibold capitalize">{c_user?.fname}!</span>
    </div>
  );
};

export default getRouteContent;

const renderRouteLabel = ({ label, isBackLink = false, routePath }) =>
  isBackLink ? (
    <Link
      to={routePath ? routePath : -1}
      className="bg-[#FFFFFF1A] px-2 py-1 rounded-full left-2 inline-flex items-center line-clamp-1"
    >
      <DownArrow className="text-black rotate-90 shrink-0" size="w-5 h-5" />
      <span className="text-black ml-1 text-base sm:text-[20px] text-left font-medium leading-[100%] line-clamp-1">
        {label}
      </span>
    </Link>
  ) : (
    <span className="text-black ml-1 text-[20px] font-bold leading-[100%]">
      {label}
    </span>
  );
