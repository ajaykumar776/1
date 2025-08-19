import React, { lazy, Suspense } from "react";
import { useSelector } from "react-redux";
const ConnextTab = lazy(() => import("components/connext/ConnextTab"));
const Requests = lazy(() => import("../components/connext/Requests"));

const SkeletonTab = () => (
  <div className="space-y-4 p-4">{[...Array(3)].map((_, i) => (
    <div key={i} className="bg-gray-200 h-14 rounded-md animate-pulse" />
  ))}</div>
);

const SkeletonRequest = () => (
  <div className="space-y-3 p-4">{[...Array(2)].map((_, i) => (
    <div key={i} className="bg-gray-300 h-10 rounded animate-pulse" />
  ))}</div>
);

const Connext = () => {
  const allUsers = useSelector((state) => state.app.allUsers);
  const connectedUsers = useSelector((state) => state.app.connectedUsers);

  return (
    <div className="flex gap-x-3 xl:gap-x-6 justify-center w-full overscroll-none font-inter p-3">
      <div className="w-full max-w-[672px] space-y-4">
        <Suspense fallback={<SkeletonTab />}>
          <ConnextTab
            allUsers={allUsers}
            connectedUsers={connectedUsers}
          />
        </Suspense>
      </div>

      {/* Sidebar */}
      <div className="w-full hidden xl:block max-w-[460px] overflow-y-auto">
        <div className="relative lg:fixed top-[100px] text-white w-full lg:w-[380px] xl:w-[460px] smooth-scroll h-[85vh] space-y-3 overflow-y-auto custom-scrollbar">
          <Suspense fallback={<SkeletonRequest />}>
            <Requests connectedUserslist={connectedUsers?.data?.response?.users || []} />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default Connext;
