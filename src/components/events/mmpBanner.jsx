import React, { useEffect, useState } from "react";
import rajivSing from "../../assets/icons/rajivSing.svg";
import paceLogo from "../../assets/icons/pace_logo.svg";
import mmp_logo from "../../assets/icons/mmp_logo.svg";
import logo from "../../assets/icons/qlone_logo.svg";
import zoomIcon from "../../assets/images/zoomImg.svg";
import eventBanner from "../../assets/icons/event/eventBanner.svg";
import downloadIcon from "../../assets/icons/downloadImg.png";
import { EventPlayIcon } from "assets/IconComponents/ConnectIcons";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import mmplogo from "assets/images/HomeFeed/MMp_logo.svg";


const MmpBanner = () => {
  const handleStartSessionClick = (link) => {
    window.open(link, "_blank");
    // setShowZoomSdk(true);
  };
  const navigate = useNavigate();
  const [zoomLinks, setZoomLinks] = useState([]);

  const {
    auth: { user: c_user },
    dependency: { upcomingEvents },
  } = useSelector((state) => state.app);

  const [activeEvent, setActiveEvent] = useState({});

  useEffect(() => {
    if (c_user?.email?.indexOf("@quantumleap.co.in") > -1) {
      setZoomLinks(activeEvent?.zoomRooms);
    } else {
      if (c_user?.bubble_ref_data?.Event_Zoom1 == "Yes") {
        setZoomLinks([activeEvent?.zoomRooms?.[0]]);
      } else if (c_user?.bubble_ref_data?.Event_Zoom2 == "Yes") {
        setZoomLinks([activeEvent?.zoomRooms?.[1]]);
      } else if (c_user?.bubble_ref_data?.Event_Zoom3 == "Yes") {
        setZoomLinks([activeEvent?.zoomRooms?.[2]]);
      }
    }
  }, [c_user, activeEvent]);

  const fetchEvents = async () => {
    if (c_user) {
      if (upcomingEvents?.MMP) {
        if (upcomingEvents?.MMP) {
          setActiveEvent(upcomingEvents?.MMP);
        } else {
          navigate("/home");
        }
      }
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [upcomingEvents]);

  const handleDownload = async (taskUrl) => {
    try {
      const response = await fetch(taskUrl, {
        method: "GET",
        mode: "cors",
      });
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download =
        decodeURIComponent(taskUrl.split("/").pop()) || "download.pdf"; // Extract filename from URL or use default
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url); // Clean up
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <div
      id="eventBanner"
      className="rounded-[24px] p-3 mt-4 text-white space-y-6 pb-5 m-2 sm:mx-5 bg-no-repeat bg-center  bg-cover"
      style={{ backgroundImage: `url(${eventBanner})` }}
    >
      <div className="flex justify-between items-start p-1 md:p-4">
        <img
          src={rajivSing}
          alt="rajivSing"
          className="object-contain h-[25px]  md:h-[32px] w-full  md:max-w-[75px]"
        />
        <img
          src={mmplogo}
          alt="paceLogo"
          className="object-contain  md:h-[104px] w-[100px]  md:w-full md:max-w-[171px] "
        />

        <img
          src={logo}
          alt="logo"
          className="object-contain h-[40px] md:h-[48px] w-full   md:w-[57px]  md:max-w-[75px]"
        />
      </div>
      <h1>
        <h2 className=" text-[20px] lg:text-[29px] leading-[150%] font-normal">
          From Invisible to Unstoppable
        </h2>

        <h2 className="  text-[20px] lg:text-[29px] leading-[150%] font-bold block md:inline-block ml-1">
          {" "}
          Your Growth, Redefined!
        </h2>
      </h1>

      {/* <div>
        {data?.zoomRooms?.length > 0 && (
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {data?.zoomRooms?.map((link, index) => (
              <div
                key={index}
                className="flex items-center h-[50px] md:h-[60px] max-w-[529px] w-full gap-3 justify-center text-[#141414] rounded-[14px] px-4 text-xl lg:text-[20px] font-bold leading-[100%] py-1 border-[1.5px] border-white/40 bg-[linear-gradient(5deg,_#EF9A19_-0.37%,_#FFC938_108.9%)] cursor-pointer"
                onClick={() => handleStartSessionClick(link)}
              >
                <span className="mr-2">Session {index + 1}:</span>
                <EventPlayIcon />
                <span>Start Your Session</span>
              </div>
            ))}  
          </div>
        )}  
      </div> */}

      <div>
        {activeEvent?.status === "Inactive" ? (
          <div>
            <div
              className="flex items-center group h-[50px] md:h-[60px] w-full mx-auto max-w-[529px] gap-3 justify-center text-[#141414] rounded-[14px] px-4 text-base lg:text-[20px] font-bold leading-[100%] py-1 border-[1.5px] border-white/40 bg-gray-300 cursor-pointer hover:bg-[linear-gradient(5deg,_#EF9A19_-0.37%,_#FFC938_108.9%)]"
              // onClick={() => handleStartSessionClick(link)}
            >
              <span className="hidden group-hover:block">
                {" "}
                30 minutes before, the link will be enabled{" "}
              </span>
              <span className=" group-hover:hidden  block">
                {" "}
                Start Your Session
              </span>
            </div>
          </div>
        ) : (
          <div>
            {zoomLinks?.length > 0 && (
              <div className="flex flex-wrap justify-center gap-4 mt-4">
                {zoomLinks?.map((link, index) => (
                  <div
                    key={index}
                    className="flex items-center h-[50px] md:h-[60px] w-full mx-auto max-w-[529px] gap-3 justify-center text-[#141414] rounded-[14px] px-4 text-base lg:text-[20px] font-bold leading-[100%] py-1 border-[1.5px] border-white/40 bg-[linear-gradient(5deg,_#EF9A19_-0.37%,_#FFC938_108.9%)] cursor-pointer"
                    onClick={() => handleStartSessionClick(link)}
                  >
                    {/* <span className="mr-2">Session {index + 1}:</span> */}
                    <EventPlayIcon />
                    <span>Start Your Session</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div>
        {activeEvent?.enabledWorkbook && activeEvent?.workbookUrl && (
          <div
            // href={activeEvent?.workbookUrl}
            // download
            // target="_blank"
            // rel="noopener noreferrer"
            onClick={() => handleDownload(activeEvent?.workbookUrl)}
            className="rounded-[14px] w-full h-[45px] whitespace-nowrap cursor-pointer md:h-[60px] max-w-[529px] my-3 px-20 text-[14px] md:text-base font-medium leading-[100%] mx-auto py-3 border-[1.5px] flex items-center justify-center gap-2"
          >
            Download Your Workbook
            <img
              src={downloadIcon}
              alt="downloadIcon"
              className="inline-block w-5 h-5"
            />
          </div>
        )}
      </div>

      <div className="text-[#90A3BF] text-[14px] tracking-[-0.028px] md:text-base font-medium leading-[150%] inline-block text-center mt-4 ">
        <span>Make sure you have installed</span>

        <a
          href="https://zoom.us/signin/success/download#/login-success"
          target="_blank"
        >
          <img
            src={zoomIcon}
            alt="zoomIcon"
            className="object-contain inline-block align-middle"
          />
        </a>
        <span>in your system to make sure you can attend the program.</span>
      </div>
    </div>
  );
};

export default MmpBanner;
