import React from "react";

export const SidebarSkeleton = () => {
  return (
    <div className="bg-white border-r border-[#E4E7EB] h-screen sticky top-0 pl-2 xl:pl-5 pr-3 py-3 animate-pulse">
      {/* Logo Skeleton */}
      <div className="w-full pb-4 mb-4 relative z-40">
        <div className="h-8 w-28 bg-gray-200 rounded ml-5 mb-2" />
        <div className="h-4 w-16 bg-gray-100 rounded ml-5" />
      </div>

      {/* Sidebar Items Skeleton */}
      <div className="space-y-3">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="flex items-center px-4 py-3 rounded-lg mr-2 bg-gray-100"
          >
            <div className="h-6 w-6 bg-gray-300 rounded-full" />
            <div className="ml-3 h-4 w-24 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const NavbarSkeleton = () => {
  return (
    <nav className="w-full bg-white py-5 md:py-3 px-5 sm:px-10 lg:px-2 border-b animate-pulse">
      <div className="flex justify-between items-center max-w-[1440px] mx-auto lg:pl-[220px] xl:pl-[255px]">
        {/* Left: Greeting */}
        <div className="h-6 w-64 bg-gray-200 rounded" />

        {/* Right: Desktop Skeleton */}
        <div className="hidden md:flex items-center gap-4 pr-3">
          {/* Chat button */}
          <div className="h-[40px] xl:h-[48px] w-[40px] xl:w-[48px] bg-gray-100 rounded-full" />

          {/* Notification */}
          <div className="h-[40px] xl:h-[48px] w-[40px] xl:w-[48px] bg-gray-100 rounded-full" />

          {/* Profile dropdown */}
          <div className="h-[40px] xl:h-[48px] w-[40px] xl:w-[48px] bg-gray-100 rounded-full" />
        </div>

        {/* Mobile: Avatar + icons */}
        <div className="md:hidden flex items-center gap-3">
          <div className="w-6 h-6 bg-gray-300 rounded-full" />
          <div className="relative w-6 h-6 bg-gray-300 rounded-full" />
          <div className="w-6 h-6 bg-gray-300 rounded-full" />
        </div>
      </div>
    </nav>
  );
};

export const PageContentSkeleton = () => {
  return (
    <div className="mt-[70px] overflow-y-auto relative pb-16 lg:pb-2 animate-pulse px-4 sm:px-6 lg:px-8">
      {/* Page Title */}
      <div className="h-8 w-48 bg-gray-200 rounded mb-6" />

      {/* Top Filter/Search bar */}
      <div className="flex gap-4 mb-6">
        <div className="h-10 w-40 bg-gray-200 rounded" />
        <div className="h-10 w-24 bg-gray-200 rounded" />
        <div className="h-10 w-24 bg-gray-200 rounded hidden sm:block" />
      </div>

      {/* Feed Items */}
      <div className="space-y-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gray-300 rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/3 bg-gray-200 rounded" />
                <div className="h-3 w-1/4 bg-gray-100 rounded" />
              </div>
            </div>
            <div className="h-4 bg-gray-200 rounded w-5/6 mb-2" />
            <div className="h-4 bg-gray-200 rounded w-2/3 mb-4" />
            <div className="h-40 bg-gray-100 rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const HomeFeedSkeleton = () => {
  return (
    <div
      className="flex gap-x-3 relative xl:gap-x-6 justify-center w-full font-inter smooth-scroll h-[92vh] max-w-[1220px] mx-auto p-3 animate-pulse"
      id="PostsMainContent"
    >
      {/* Main Feed Section */}
      <div className="w-full max-w-[672px] space-y-4 mt-2">
        {/* Skeleton: Create Post Box */}
        <div className="bg-white p-4 rounded-lg shadow border border-gray-100 space-y-3">
          <div className="h-4 w-1/3 bg-gray-200 rounded" />
          <div className="h-10 bg-gray-100 rounded-md" />
        </div>

        {/* Skeleton: Multiple Post Cards */}
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-lg shadow border border-gray-100 space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-300 rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/4 bg-gray-200 rounded" />
                <div className="h-3 w-1/3 bg-gray-100 rounded" />
              </div>
            </div>
            <div className="h-4 w-5/6 bg-gray-200 rounded" />
            <div className="h-4 w-2/3 bg-gray-200 rounded" />
            <div className="h-40 bg-gray-100 rounded-lg" />
          </div>
        ))}
      </div>

      {/* Sidebar Widgets */}
      <div className="hidden xl:block w-full lg:w-[460px] sticky top-3 h-[90vh] space-y-4 overflow-y-auto custom-scrollbar">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-lg p-4 shadow border border-gray-100 space-y-3"
          >
            <div className="h-5 w-1/2 bg-gray-200 rounded" />
            <div className="h-3 w-3/4 bg-gray-100 rounded" />
            <div className="h-3 w-2/3 bg-gray-100 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
};
export const MyProgramsSkeleton = () => (
  <div className="bg-white flex flex-col rounded-2xl border border-gray-200 overflow-hidden animate-pulse">
    <div className="h-[150px] bg-gray-200"></div>
    <div className="p-4 flex-grow flex flex-col justify-between">
      <div className="flex justify-between items-center text-sm mb-3">
        <div className="flex gap-2 items-center">
          <div className="w-7 h-7 rounded-full bg-gray-300"></div>
          <div className="w-20 h-4 bg-gray-300 rounded"></div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-300 rounded"></div>
          <div className="w-6 h-4 bg-gray-300 rounded"></div>
        </div>
      </div>
      <div className="w-3/4 h-5 bg-gray-300 rounded mb-3"></div>
      <div className="flex justify-between items-center mt-4">
        <div className="w-24 h-8 bg-gray-300 rounded-full"></div>
        <div className="flex items-center gap-2">
          <div className="w-16 h-4 bg-gray-300 rounded"></div>
          <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
        </div>
      </div>
    </div>
  </div>
);


export const ProgramOverviewSkeleton = () => {
  return (
    <div className="bg-white flex flex-col rounded-2xl border border-gray-200 overflow-hidden animate-pulse">
      {/* Cover Image Skeleton */}
      <div className="h-[150px] bg-gray-200 rounded-t-2xl"></div>

      {/* Content Section */}
      <div className="p-4 flex-grow flex flex-col justify-between">
        {/* Mentor & Video Count Skeleton */}
        <div className="flex justify-between items-center text-sm mb-3">
          <div className="flex gap-2 items-center">
            <div className="w-7 h-7 rounded-full bg-gray-200"></div>
            <div className="w-20 h-4 bg-gray-200 rounded"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-200 rounded"></div>
            <div className="w-6 h-4 bg-gray-200 rounded"></div>
          </div>
        </div>

        {/* Title Skeleton */}
        <div className="w-3/4 h-5 bg-gray-200 rounded mb-3"></div>

        {/* Buttons Skeleton */}
        <div className="flex justify-between items-center mt-4">
          <div className="w-24 h-8 bg-gray-300 rounded-full"></div>
          <div className="flex items-center gap-2">
            <div className="w-16 h-4 bg-gray-200 rounded"></div>
            <div className="w-4 h-4 bg-gray-200 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>

  );
};


// Skeleton Loader for BottomBar
export const BottomBarSkeleton = () => (
  <div className="h-[60px] bg-white flex justify-around items-center border-t animate-pulse">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="h-4 w-12 bg-gray-200 rounded"></div>
    ))}
  </div>
);

export const ServiceCardSkeleton = () => {
  return (
    <div className="animate-pulse relative pb-10 overflow-hidden">
      <div className="relative pt-2 md:pt-5">
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5 xl:gap-8 mx-3 md:mx-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-3 xl:p-4 space-y-3 md:space-y-5 text-left shadow-md flex flex-col justify-between items-start"
            >
              {/* Banner image skeleton */}
              <div className="h-[100px] md:h-[128px] w-full rounded-md bg-gray-200" />

              {/* Title and category skeleton */}
              <div className="space-y-2 w-full">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-200 rounded w-1/2 hidden md:block" />
              </div>

              {/* Profile and name */}
              <div className="flex items-center gap-x-2 w-full">
                <div className="w-[20px] md:w-[34px] h-[20px] md:h-[34px] bg-gray-200 rounded-full" />
                <div className="space-y-1 w-full">
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                  <div className="h-2 bg-gray-200 rounded w-1/3 hidden md:block" />
                </div>
              </div>

              {/* Button skeleton */}
              <div className="h-9 bg-gray-200 rounded-lg w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export const SellerCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl p-3 xl:p-5 space-y-5 flex flex-col border justify-between items-center animate-pulse">
      {/* Image Skeleton */}
      <div className="w-[80px] xl:w-[120px] h-[80px] xl:h-[120px] bg-gray-200 rounded-full" />

      {/* Name & Profession Skeleton */}
      <div className="w-full text-center space-y-2">
        <div className="h-4 w-3/4 mx-auto bg-gray-200 rounded" />
        <div className="h-3 w-1/2 mx-auto bg-gray-200 rounded" />
      </div>

      {/* Button Skeleton */}
      <div className="w-full h-10 bg-gray-200 rounded-lg" />
    </div>
  );
};


export const TextPostSkeleton = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-[16px] p-4 w-full max-w-[672px] mx-auto animate-pulse">
      {/* Top Section */}
      <div className="flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <div className="w-[40px] h-[40px] rounded-full bg-gray-300" />
          <div className="space-y-2">
            <div className="h-4 w-32 bg-gray-300 rounded" />
            <div className="h-3 w-24 bg-gray-200 rounded" />
          </div>
        </div>
        <div className="h-6 w-20 bg-gray-200 rounded-full" />
      </div>

      {/* Post Content */}
      <div className="mt-4 space-y-3">
        <div className="h-4 w-4/5 bg-gray-300 rounded" />
        <div className="h-4 w-3/4 bg-gray-200 rounded" />
        <div className="h-4 w-1/2 bg-gray-200 rounded" />
      </div>

      {/* Image/Video block */}
      <div className="mt-4 h-48 w-full bg-gray-200 rounded-lg" />

      {/* Likes section */}
      <div className="mt-4 h-4 w-32 bg-gray-200 rounded" />

      {/* Tags */}
      <div className="mt-2 flex gap-2">
        <div className="h-6 w-16 bg-gray-200 rounded-full" />
        <div className="h-6 w-12 bg-gray-200 rounded-full" />
      </div>

      {/* Comment Section */}
      <div className="mt-4 h-10 bg-gray-100 rounded" />
    </div>
  );
};
