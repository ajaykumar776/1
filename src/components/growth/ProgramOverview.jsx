import React, { useEffect, useState } from "react";
import VideoCamera from "../../assets/IconComponents/VideoCamera";
import ArrowRight from "../../assets/IconComponents/ArrowRight";
import { useLocation, useNavigate } from "react-router-dom";

import growth_thumb1 from "assets/images/growth/growth-thumb1.svg";
import growth_thumb2 from "assets/images/growth/growth-thumb2.svg";
import growth_thumb3 from "assets/images/growth/growth-thumb3.svg";

const growthThumbnails = [growth_thumb1, growth_thumb2, growth_thumb3];
const getRandomThumbnail = () => {
  return growthThumbnails[Math.floor(Math.random() * growthThumbnails.length)];
};

const ProgramOverview = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { program } = location.state || {};

  const {
    video_count,
    mentor,
    title,
    mentor_image,
    sections = [],
    coverImage,
    shortDescription = "N/A",
  } = program;

  const lessons = sections.reduce(
    (acc, section) => [...acc, ...(section.lessons || [])],
    []
  );

  const scrollToTop = () => {
    const element = document.getElementById("scroll-to-top");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Set initial active lesson
  useEffect(() => {
    scrollToTop();
  }, []);

  

  const [isExpanded, setIsExpanded] = useState(false);

  const toggleText = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="program-overview mt-3 md:mt-5 bg-white " id="scroll-to-top">
      <div className="border border-[#EBEBEB] rounded-[26px] p-[20px] md:p-[32px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Image Section */}
        <div className="h-[222px] w-full sm:w-[100%] col-span-2 lg:col-span-5 border border-[#EBEBEB] rounded-[26px] flex-shrink-0 overflow-hidden">
          {coverImage?.thumbnail ? (
            <img
              src={coverImage.thumbnail}
              alt="program-img"
              className="w-full h-full object-cover object-center rounded-[26px]"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://placehold.co/300x200"; // fallback image
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center flex-col">
               <span className="text-md text-center line-clamp-1 mx-3">
                {title}
                <br />
                </span>
                <span className="text-sm text-gray-500 mt-3">
                  (No image available)
                </span>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="flex flex-col sm:col-span-2 lg:col-span-7 text-left md:w-[90%] h-full pt-2 space-y-3 ">
          {/* Video Details */}
          <div className="flex items-center gap-4">
            <VideoCamera width={24} height={24} color="#5278FF" />
            <div className="text-[12px] md:text-[16px] font-normal leading-[24px] text-[#061C3D]">
              {video_count || 0} Videos
            </div>
          </div>

          {/* Program Title */}
          <div className="text-[16px] md:text-[20px] font-semibold leading-[28px] tracking-[-0.24px] line-clamp-2 mt-4">
            {title}
          </div>

          <div className="text-[14px] md:text-[16px] font-normal leading-[24px] text-[#7A7A7A] mt-2">
            <div
              style={{
                maxHeight: isExpanded ? "none" : "4.5em", // approx 3 lines
                overflow: "hidden",
              }}
              dangerouslySetInnerHTML={{ __html: shortDescription }}
            />

            {/** Show button only if content is long enough */}
            {shortDescription.length > 150 && (
              <button
                onClick={toggleText}
                style={{ color: "#2563EB", marginTop: "8px", fontSize: "14px" }}
              >
                {isExpanded ? "View Less" : "View More"}
              </button>
            )}
          </div>

          {/* Action and Author Section */}
          <div className="flex items-center mt-6 md:gap-10 flex-wrap">
            <div className="w-[135px]">
              <div
                onClick={() =>
                  navigate("/growth/started-program", { state: { program } })
                }
                className=" bg-black inline-flex group text-white rounded-[75px] cursor-pointer px-3  py-[8px]  justify-start items-center transition duration-300"
              >
                <span className="text-[14px] font-medium"> Get Started</span>
                <span className="hidden group-hover:block duration-500 transition-all ease-linear ">
                  <ArrowRight width={20} height={20} color="white" />
                </span>
              </div>
            </div>

            {/* Author Info */}
            <div className="flex items-center gap-3 border-l pl-10 mt-4 sm:mt-0">
              <div className="w-[34px] h-[34px] border rounded-full">
                <img
                  src={mentor_image}
                  alt="mentor_image"
                  className="object-contain"
                />
              </div>
              <div className="text-[#061C3D] font-medium">{mentor} </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="text-[20px] leading-[100%] text-bold text-left my-2 md:my-10">
          Program Overview{" "}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 p-2 md:p-4 ">
          {lessons.map((lesson, index) => (
            <div
              key={index}
              onClick={() =>
                navigate("/growth/started-program", {
                  state: {
                    program,
                    activeLessonId: lesson._id,
                  },
                })
              }
              className="border rounded-[16px] cursor-pointer border-[#E0E0E0] shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 hover:scale-105"
            >
              {/* Background Section */}
              <div
                className={`md:h-[135px] h-[120px] w-full overflow-hidden flex items-center justify-center`}
                style={{background: `linear-gradient(to right, ${lesson?.color_start || "#E0E0E0"}, ${lesson?.color_end || "#E0E0E0"})`, color: 'white'}}
              >
                    {lesson.image?.thumbnail ? (
                      <img
                        src={lesson?.image?.thumbnail || ""}
                        alt={lesson?.title}
                        className="object-fit w-full h-full"
                      />
                    ) : (
                      <div className="h-full w-full relative">

                        <span className="text-[#232323cc] md:text-[20px] text-[16px] font-semibold w-[80%] h-full line-clamp-2 leading-[1.2] absolute z-10 top-5 left-2 text-left bg-transparent">
                          <span className="line-clamp-2">{lesson?.title}</span>
                        </span>
                        <img
                          src={getRandomThumbnail()}
                          alt="growth thumbnail"
                          className="object-contain absolute bottom-0 right-0 h-[80%]"
                        />
                      </div>
                    )}
              </div>

              {/* Title Section */}
              <div className="py-[20px] text-left pl-3 text-[16px] font-medium text-[#333] ">
                <span className="line-clamp-2 "> {lesson.title} </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgramOverview;
