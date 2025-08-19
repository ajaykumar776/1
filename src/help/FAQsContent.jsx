import React, { useState } from "react";
import searchIcon from "../assets/icons/searchIcon.svg";
import HomeWedLayout from "components/HomeFeed/HomeWedLayout";
import { useLocation } from "react-router-dom";
import Modal from "components/shared/Model";
import bgHelp from '../assets/images/helpBg.svg'
import { Link } from "react-router-dom";
import DownArrow from "assets/IconComponents/DownArrow";


const FAQsContent = () => {
  const [search, setSearch] = useState("");
  const location = useLocation();
  const { item } = location.state || { item: {} };

  const [videoData, setVideoData] = useState({ open: false, url: "" });

  const contentList = item.content || [];

  const filteredContent = contentList.filter((contentItem) =>
    contentItem.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <HomeWedLayout>
   <div className="p-5 max-w-[1220px] mx-auto">
      <div className=" py-10 rounded-3xl space-y-10 bg-no-repeat relative  bg-cover bg-center" style={{backgroundImage:`url(${bgHelp})`}}>



      <Link
        to={-1}
        className="bg-[#FFFFFF1A] px-2 py-1 rounded-full absolute top-2 left-2 hidden md:inline-flex items-center"
      >
        <DownArrow className="text-white  rotate-90" size="w-5 h-5" />
        <span className="text-white ml-1 font-medium leading-[100%]">Back</span>
      </Link>
          <h2 className="font-bold text-[32px] leading-[50px] text-white">
            {item.title} FAQs
          </h2>

          <div className="relative px-2 py-3 flex items-center bg-[#FAFAFA] rounded-[10px] max-w-[943px] w-[90%] sm:w-[70%] mx-auto">
            <img src={searchIcon} alt="search" className="w-5 h-5" />
            <input
              type="text"
              placeholder="Type Here"
              className="w-full pl-4 outline-none bg-transparent"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
          {filteredContent.map((videoItem, index) => (
            <VideoCard
              key={index}
              videoItem={videoItem}
              onClick={() =>
                setVideoData({
                  open: true,
                  url: videoItem.videoUrl,
                })
              }
              videoData={videoData}
              setVideoData={setVideoData}
            />
          ))}
        </div>
      </div>
    </HomeWedLayout>
  );
};

const VideoCard = ({ videoItem, onClick, videoData, setVideoData }) => {
  if (!videoItem) return null;

  return (
    <div
      className="bg-[#FFFFFF] rounded-xl border border-[#E0E0E0] overflow-hidden cursor-pointer hover:shadow-md transition"
      onClick={onClick}
    >
      <img
        src={videoItem.tambImg}
        alt={videoItem.title || "Video Thumbnail"}
        className="w-full h-[150px] object-cover"
      />
      <h2 className="p-3 text-[14px] text-left font-medium my-6">
        {videoItem.title || "Untitled Video"}
      </h2>

      <Modal
        isOpen={videoData.open && videoItem.videoUrl === videoData.url}
        onClose={() => setVideoData({ open: false, url: "" })}
        
        
      >
         <div className="flex justify-center items-center flex-col h-[340px] p-4 md:p-6">
         <div className=" w-full md:w-[500px] h-full rounded-lg overflow-hidden p-2 ">
          
          
          <iframe
              src={videoItem.videoUrl}
              title={videoItem.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full object-contain rounded-md"
          >
            Your browser does not support iframes.
          </iframe>
        </div>
        </div>

      </Modal>
    </div>
  );
};

export default FAQsContent;

