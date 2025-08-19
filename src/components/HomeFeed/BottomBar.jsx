import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import cx from "classnames";
import {
  BottomBazzerIcon,
  BottomContextIcon,
  BottomGrowthIcon,
  BottomHomeIcon,
} from "../../assets/IconComponents/BottomBarICons";
import { useSelector } from "react-redux";
import { PaceIcon } from "../../assets/homeIcons/iconSetup";
import proficornImg from "../../assets/images/Proficorn.svg";

const BottomBar = ({blur = false}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { auth } = useSelector((state) => state.app);

  const [activeLink, setActiveLink] = useState("/home");

  const sidebarLinks = [
    { paths: ["/home"], name: "Home", icon: BottomHomeIcon },
    {
      paths: [
        "/growth",
        "/growth/started-program",
        "/growth/program-Overview",
        "/growth/resourceview",
        "/growth/allresource",
        "/growth/program-overview",
        "/growth/viewpdf",
      ],
      name: "Growth",
      icon: BottomGrowthIcon,
    },
    { paths: ["/connext"], name: "Connext", icon: BottomContextIcon },

    {
      paths: [
        "/bazaar",
        "/bazaar/buyer-Service",
        "/bazaar/buyer-seller",
        "/bazaar/buyer-orders",
        "/bazaar/buyer-appointment",
        "/bazaar/service-details",
        "/seller",
        "/seller/service",
        "/seller/appointment",
        "/seller/addservice",
        "/seller/orders",
      ],
      name: "Bazaar",
      icon: BottomBazzerIcon,
    },
    // { paths: ["/settings"], name: "Programs", icon: PaceIcon },
  ];

  if(auth?.EventAccess?.includes("PACE")){
    sidebarLinks.push({ order: 6, paths: ["/event"], name: "PACE ", icon: PaceIcon });
  }
  if(auth?.EventAccess?.includes("MMP")){
    sidebarLinks.push({ order: 7, paths: ["/mmp-event"], name: "MMP ", icon: PaceIcon });
  }
  if(auth?.EventAccess?.includes("BMA")){
    sidebarLinks.push({ order: 7, paths: ["/bma-event"], name: "BMA ", icon: PaceIcon });
  }
  if(auth?.EventAccess?.includes("OLI")){
    sidebarLinks.push({ order: 7, paths: ["/oli-event"], name: "OLI ", icon: PaceIcon });
  }
  if(auth?.EventAccess?.includes("TPP")){
    sidebarLinks.push({ order: 7, paths: ["/tpp-event"], name: "TPP ", icon: PaceIcon });
  }
    if(auth?.EventAccess?.includes("MMA")){
    sidebarLinks.push({ order: 7, paths: ["/mma-event"], name: "MMA ", icon: PaceIcon });
  }
    if(auth?.EventAccess?.includes("PMP")){
    sidebarLinks.push({ order: 7, paths: ["/pmp-event"], name: "PMP", icon: PaceIcon });
  }


  // sidebarLinks.push({
  //   order: 14,
  //   paths: ["/proficorn"],
  //   name: "Proficorn",
  //   img : <img
  //     src={proficornImg}
  //     alt="Proficorn"
  //     className="w-[24px] h-[24px] object-contain"
  //   />
  // })


  useEffect(() => {
    setActiveLink(location.pathname);
  }, [location.pathname]);

  const handleNavigate = (linkPaths) => {
    if (!linkPaths.includes(activeLink)) {
      setActiveLink(linkPaths[0]);
      navigate(linkPaths[0]);
    }
  };

  const isActive = (linkPaths) => {
    return linkPaths?.includes(activeLink);
  };

  return (
    <div className="fixed  bottom-0 left-0 w-full bg-white shadow-md flex justify-around items-center py-2 lg:hidden">
      {sidebarLinks.map((link, index) => {
        const Icon = link.icon;
        return (
          <div
            key={index}
            className={cx(
              "flex flex-col items-center justify-center border-b-2 border-transparent cursor-pointer font-medium pb-2 text-[#A3A3A3] text-[10px] leading-[14px]",
              {
                "!text-[#141414] !border-b-2 !border-[#FFDCA6]": isActive(link.paths),
                "blur-sm pointer-events-none": blur && !isActive(link.paths)
              }
            )}
            onClick={() => handleNavigate(link.paths)}
          >
            {Icon && (
              <Icon isActive={() => isActive(link?.paths)} />
            )}
            {link?.img && (
              <img
                src={proficornImg}
                alt="Proficorn"
                className="w-[24px] h-[24px] object-contain"
              />
            )}
            <span className="text-xs mt-1">{link.name}</span>
          </div>
        );
      })}
    </div>
  );
};

export default BottomBar;
