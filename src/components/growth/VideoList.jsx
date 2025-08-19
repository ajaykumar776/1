import React, { useState, useEffect } from "react";
import DownArrow from "assets/IconComponents/DownArrow";
import cx from "classnames";
import playIcon from "../../assets/icons/playIcon.svg";
import resumeIcon from "../../assets/icons/resumeIcon.svg";
import ReactTooltipComponent from "components/shared/ReactTooltip";
import growth_thumb1 from "assets/images/growth/growth-thumb1.svg";
import growth_thumb2 from "assets/images/growth/growth-thumb2.svg";
import growth_thumb3 from "assets/images/growth/growth-thumb3.svg";

const growthThumbnails = [growth_thumb1, growth_thumb2, growth_thumb3];
const getRandomThumbnail = () => {
  return growthThumbnails[Math.floor(Math.random() * growthThumbnails.length)];
};

const VideoList = ({ sections = [], onLessonSelect, activeLesson }) => {
  const [activeIndex, setActiveIndex] = useState(0); // Track active section
  const [activeLessonId, setActiveLessonId] = useState(null); // Track active lesson

  useEffect(() => {
    // Flatten all lesson IDs from sections
    const activeLessonIds = sections?.flatMap(
      (section) => section.lessons?.map((lesson) => lesson._id) || []
    );

    // Check if activeLesson is valid
    if (activeLesson && activeLessonIds?.includes(activeLesson._id)) {
      setActiveLessonId(activeLesson._id);
    } else if (!activeLessonIds?.includes(activeLessonId)) {
      // Default to the first valid lesson ID if activeLessonId is not valid
      const activeId = activeLessonIds?.[0] || null;
      setActiveLessonId(activeId);
    }
  }, [sections, activeLesson, activeLessonId]);

  const handleLessonClick = (lesson) => {
    setActiveLessonId(lesson._id);
    onLessonSelect(lesson);
  };

  return (
    <div>
      {sections
        ?.sort((a, b) => a.number - b.number)
        .map((section, index) => (
        <div key={index}>
          {/* Section Header */}
          <div
            onClick={() =>
              setActiveIndex((prev) => (prev === index ? null : index))
            }
            className={cx(
              "bg-[#f1f4f6] border-l-[5px] border-transparent rounded-[8px] py-4 mt-3 px-4 flex justify-between items-center cursor-pointer",
              {
                "!border-[#0156D2] !border-l-[5px]": activeIndex === index,
              }
            )}
          >
            <div className="flex items-center w-full flex-1">
              <img
                src={activeIndex !== index ? playIcon : resumeIcon}
                alt="playIcon"
                className="object-contain"
              />

              
              <span
                className={cx("ml-2 font-medium line-clamp-1 flex-1 min-w-0 text-left", {
                  "text-[#0156D2]": activeIndex === index,
                })}
                data-tooltip-id="custom-tooltip"
                data-tooltip-content={section.title}
              >
                {section.title}
              </span>
            </div>

            <div
              className={cx(
                "rotate-0 transform shrink-0 transition-transform duration-300 ease-in-out",
                { "!rotate-180": activeIndex === index }
              )}
            >
              <DownArrow color="#000000" />
            </div>
          </div>

          {/* Lessons */}
          <div
            className={cx(
              "mt-3 flex flex-col gap-y-4 overflow-hidden transform transition-transform duration-300 ease-in-out origin-top",
              {
                "scale-y-100 opacity-100": activeIndex === index,
                "scale-y-0 opacity-0 hidden": activeIndex !== index,
              }
            )}
          >
            {section.lessons?.length > 0 ? (
              section.lessons
                .sort((a, b) => a.number - b.number)
                .map((lesson) => (
                <div
                  key={lesson._id}
                  onClick={() => handleLessonClick(lesson)}
                  className={cx(
                    "flex gap-x-6 border border-[#EBEBEB] bg-white text-[#525252] rounded-[8px] cursor-pointer p-4",
                    {
                      "!bg-[#E9EFFF] text-white !border-r-[10px] !border-[#C1D5FF]":
                        activeLessonId === lesson._id, // Highlight if active
                    }
                  )}
                  
                >
                 
                  <div
                    className="w-[120px] h-[80px] rounded-md shrink-0 overflow-hidden border"
                    style={{
                      backgroundImage: `linear-gradient(to top right, ${lesson?.color_start}, ${lesson?.color_end})`,
                    }}
                  >
                    {lesson.image?.thumbnail ? (
                      <img
                        src={lesson.image?.thumbnail || ""}
                        alt={lesson.title}
                        className="object-fit w-full h-full"
                      />
                    ) : (
                      <div className="h-full relative">
                        <span className="text-[#232323cc] text-[12px] font-semibold w-[80%] h-full line-clamp-2 leading-[1.2] absolute z-10 top-2 left-2 text-left">
                          <span className="line-clamp-2">{lesson.title}</span>
                        </span>
                        <img
                          src={getRandomThumbnail()}
                          alt="growth thumbnail"
                          className="object-contain absolute bottom-0 right-0 h-[80%]"
                        />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-col justify-between text-left">
                    <span className="text-[#525252] text-[14px] leading-[1.35] font-semibold line-clamp-3 ">
                      {lesson.title} 
                    </span>
                    <span className="text-[#8F8F8F] text-[12px] font-semibold mt-2">
                      {lesson.duration_hour > 0 && (
                        <span>{lesson.duration_hour}h /</span>
                      )}
                      <span className="ml-1">{lesson.duration_minute}m</span>
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-[#8F8F8F] text-[14px] font-semibold">
                No lessons available
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Tooltip Component */}
      <ReactTooltipComponent />
    </div>
  );
};

export default VideoList;
