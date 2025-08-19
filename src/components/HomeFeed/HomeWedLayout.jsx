import React, { lazy, useState, useMemo, useEffect } from "react";
import debounce from "lodash/debounce"; // ✅ Import debounce from lodash

import {
  SidebarSkeleton,
  NavbarSkeleton,
  BottomBarSkeleton,
  HomeFeedSkeleton,
} from "../layout/LayoutSkeletons";
import DelayedSuspense from "components/layout/DelayedSuspense";
import {useLocation} from "react-router-dom";

const Sidebar = lazy(() => import("./Sidebar"));
const NavbarHome = lazy(() => import("./NavBarHome"));
const BottomBar = lazy(() => import("./BottomBar"));

const HomeWebLayout = ({ children, blur = false }) => {
  const [searchQuery, setSearchQuery] = useState(""); // Debounced search
  const [searchInput, setSearchInput] = useState(""); // Live input
  const { pathname } = useLocation();

  useEffect(() => {
    setSearchInput("");
    setSearchQuery("")
  }, [pathname]);



  // ✅ Create a debounced version of setSearchQuery using useMemo to avoid re-creating on every render
  const debouncedSearch = useMemo(() => {
    return debounce((value) => {
      setSearchQuery(value);
    }, 1000);
  }, []);

  // ✅ Update searchInput state & call debounced function
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    setSearchQuery("");
    debouncedSearch(value); // 🔥 Triggers after 400ms of no input
  };

  const location = window.location;
  const isHome = location.pathname === "/home";

  return (
    <div className="bg-[#f7f7f7] min-h-screen w-full font-inter">
      <div className="flex">
        {/* Sidebar */}
        <div className={`w-56 xl:w-64 hidden lg:block fixed top-0 left-0 bottom-0 bg-white border-r z-40 `}>
          <DelayedSuspense fallback={<SidebarSkeleton />} delay={500}>
            <Sidebar blur={blur} />
          </DelayedSuspense>
        </div>

        {/* Main content */}
        <div className="  w-full flex-1">
          {/* Navbar */}
          <div className={`fixed top-0 left-0 right-0 z-30`}>
            <DelayedSuspense fallback={<NavbarSkeleton />} delay={500}>
              <NavbarHome
                searchQuery={searchInput}              // controlled input
                handleSearchChange={handleSearchChange} // input change handler
                setSearchQuery={setSearchQuery}
                setSearchInput={setSearchInput}
                blur={blur}

              />
            </DelayedSuspense>
          </div>

          <div className=" lg:ml-56 xl:ml-64 mt-[70px] h-[calc(100vh-70px)] overflow-y-auto relative pb-16 lg:pb-2 scrollbar-hide ">
          {isHome ? (
              <DelayedSuspense fallback={<HomeFeedSkeleton />} delay={500}>
                {React.cloneElement(children, { searchQuery })} {/* Debounced value passed down */}
              </DelayedSuspense>
            ) : (
              React.cloneElement(children, { searchQuery })
            )}
          </div>

          {/* Mobile Bottom Bar */}
          <div className="w-full z-30 lg:hidden block fixed bottom-0 bg-white shadow-sm py-2">
            <DelayedSuspense fallback={<BottomBarSkeleton />} delay={500}>
              <BottomBar   blur={blur}  />
            </DelayedSuspense>
          </div>
        </div>
      </div>
    </div>

  );
};

export default HomeWebLayout;

//  lg:ml-56 xl:ml-64 mt-[65px] sm:mt-[70px]