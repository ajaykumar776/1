import React from "react";

const videos = [
  "https://www.youtube.com/embed/IOa_BNXfSPs?si=XXtBGX7oDQeYWfYu",
  "https://www.youtube.com/embed/uUGDWgi-aA4",
  "https://www.youtube.com/embed/DADa7Zf_twg",
];

const ImpactStories = () => {
  return (
    <div className="m-2 md:m-5">
      <div className="my-10 max-w-[680px] mx-auto text-left md:text-center">
        <h2 className="text-[20px] md:text-[30px] font-bold leading-[150%] tracking-[-0.9px]">
          <span className="text-[#5278FF] mr-2">Impact</span> Stories
        </h2>
        <p className="text-[#666] text-sm md:text-base font-normal leading-[150%]">
          Listen to Stories Of Impact from other people we have worked with.
          Share your own entrepreneurial journey, reflecting grit, adaptability,
          and passion, amongst a room brimming with MSME champions!
        </p>
      </div>

      {/* Video Grid */}
      <div className="bg-[#F3F5F7] rounded-xl py-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-5">
        {videos?.map((video, index) => (
          <iframe
            key={index}
            src={video}
            title={`Impact Story ${index + 1}`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-[200px]  object-contain rounded-md"
          />
        ))}
      </div>
    </div>
  );
};

export default ImpactStories;
