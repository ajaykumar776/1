
import React from "react";
import {
  BazzarIcon,
  GrowthIcon,
  HomeIcon,
} from "../assets/homeIcons/iconSetup";
import { BottomContextIcon } from "../assets/IconComponents/BottomBarICons";

export const baseSidebarLinks = () => {
  const links = [
    { order: 1, paths: ["/home"], name: "Home", icon: HomeIcon },
    {
      order: 2,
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
      icon: GrowthIcon,
    },
    {
      order: 4,
      paths: [
        "/connext",
        "/connext-profile",
        "/settings",
        "/chat",
        "/connext-profile/:userId",
      ],
      name: "Connext",
      icon: BottomContextIcon,
    },
    {
      order: 5,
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
      icon: BazzarIcon,
    },

    // {
    //   order: 6,
    //   paths: ["/oli-event"],
    //   name: "OLI Programs", icon: PaceIcon
    // }

    // MBA Sidebar Section
    // { order: 101, paths: ["/mymba/home"], sidebar: "mymba", name: "Home", icon: HomeIconMba },
    // { order: 102, paths: ["/mymba/community"], sidebar: "mymba", name: "My Community", icon: MBACommutity },
    // { order: 103, paths: ["/mymba/sessions"], sidebar: "mymba", name: "Sessions", icon: SessionsIcon },
    // { order: 104, paths: ["/mymba/mydocs"], sidebar: "mymba", name: "My Docs", icon: CaseFileIcon },
    // { order: 105, paths: ["/home"], sidebar: "mymba", name: "Back to App", icon: BackIcon },
  ];

  return links;
};
