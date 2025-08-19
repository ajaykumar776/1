import React, { useState, useEffect, Suspense, lazy } from "react";
import cx from "classnames";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { MyProgramsSkeleton } from "components/layout/LayoutSkeletons";

// Lazy load tab components
const MyPrograms = lazy(() => import("./MyPrograms"));
const MyNotes = lazy(() => import("./MyNotes"));
const MyResources = lazy(() => import("./MyResources"));

const GroupProgram = () => {
  const [activeTab, setActiveTab] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const { myPrograms } = useSelector((state) => state.growth)
    const { myResources } = useSelector((state) => state.growth);
  

  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);
  const userType = c_user ? c_user?.program_type?.type : "";

  const tabs = [];

  if( myPrograms && myPrograms?.length > 0) {
    tabs.push({
      id: "my-programs",
      title: "My Programs",
      content: <MyPrograms />,
    });
    tabs.push({ id: "my-notes", title: "My Notes", content: <MyNotes /> });
  }
  // if (myResources && myResources?.length > 0) {
    tabs.push({
      id: "my-resources",
      title: "My Resources",
      content: <MyResources />,
    });
  // }
  // Sync active tab with URL hash on load
  useEffect(() => {
    const hash = location.hash.replace("#", "");
    const newActiveTab = tabs.findIndex((tab) => tab.id === hash);
    if (newActiveTab !== -1) {
      setActiveTab(newActiveTab);
    } else {
      setActiveTab(0); // Default tab
    }
  }, [location.hash]);

  // Handle tab switch and update URL hash
  const handleTabClick = (index) => {
    setActiveTab(index);
    navigate(`#${tabs[index].id}`);
  };

  return (
    <>
      {/* Tab Headers */}
      <div className="w-full p-2 flex justify-start items-center mt-5">
        {tabs.map((tab, index) => (
          <div
            key={tab.id}
            onClick={() => handleTabClick(index)}
            className={cx(
              "py-2 px-2 md:px-4 cursor-pointer text-[#A3A3A3] border-b-2 border-transparent text-[14px] md:text-[16px] leading-[20px] font-normal",
              {
                "!text-[#141414] font-bold border-b-2 !border-[#141414]":
                  activeTab === index,
              }
            )}
          >
            {tab.title}
          </div>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content mt-4 text-left">
        <Suspense fallback={
          <MyProgramsSkeleton />
        }>
          {tabs[activeTab]?.content}
        </Suspense>
      </div>
    </>
  );
};

export default GroupProgram;
