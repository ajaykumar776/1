import React from "react";
const ZoomMeeting = React.lazy(() => import("components/events/ZoomSdk"));
// import ZoomMeeting from "components/events/ZoomSdk";
const ZoomSdkPage = () => {
  return (
      <div className="w-full bg-white mx-auto font-inter pt-10  h-screen overflow-y-auto">
        <ZoomMeeting />
      </div>
    
  );
};

export default ZoomSdkPage;
