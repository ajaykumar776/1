import React, { useState, useEffect } from "react";
import editIcon from "../../assets/icons/editIcon.svg";
import cx from "classnames";
import VideoList from "./VideoList";
import CreateNoteModel from "./CreateNoteModel";
import TaskTemplates from "./TaskTemplates";
import { useLocation } from "react-router-dom";
import emptyNote from "../../assets/images/noTemPlates.svg";

const GetStarted = () => {
  const location = useLocation();
  const { program, activeLessonId } = location.state || {};

  const [activeLesson, setActiveLesson] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [notes, setNotes] = useState([]);

  const scrollToTop = () => {
    const element = document.getElementById("scroll-to-top");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Set initial active lesson
  useEffect(() => {
    if (program?.sections) {
      const lessons = program.sections.flatMap(
        (section) => section.lessons || []
      );
      const initialLesson =
        lessons.find((lesson) => lesson._id === activeLessonId) || lessons[0];
      setActiveLesson(initialLesson);
      scrollToTop();
    }
  }, [program, activeLessonId]);

  const handleOpenModal = () => setIsNoteModalOpen(true);
  const handleCloseModal = () => setIsNoteModalOpen(false);

  const handleSaveNote = (newNote) => {
    setNotes([...notes, newNote]);
  };

  const tabs = [
    {
      title: "About video",
      content: (
        <>
          {activeLesson?.description ? (
            <div
              dangerouslySetInnerHTML={{
                __html: activeLesson?.description,
              }}
            />
          ) : (
            <div className="w-full mx-auto text-black flex justify-center items-center flex-col py-14 space-y-5">
              <img src={emptyNote} alt="emptyNote" className="object-contain" />
              <h2 className="text-[16px] font-bold leading-[135%]">
                No description available
              </h2>
            </div>
          )}
        </>
      ),
    },
    {
      title: "Task templates & samples",
      content: <TaskTemplates passedTasks={activeLesson?.tasks || []} />,
    },
  ];

  return (
   <div id="scroll-to-top" className="bg-white h-full">
     <div className="p-1 md:p-4" >
      {/* Video Section */}
      <div className="border rounded-t-[8px] overflow-hidden h-full ">
        <div className="video-container h-[205px] md:h-[365px]">
          {activeLesson?.url ? (
            <iframe
              src={activeLesson.url}
              title={activeLesson.title || "Video"}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-[200px] md:h-[362px]"
            />
          ) : (
            <div className="w-full h-[200px] md:h-[362px] flex items-center justify-center bg-gray-200">
              No video available
            </div>
          )}
        </div>

        {/* Title and Notes Button */}
        <div className="flex  justify-between items-center p-4 border gap-x-4">
          <div className="text-[16px] md:text-[24px] font-bold leading-[28px] md:leading-[36px] flex-1 text-left break-all line-clamp-1">
            {activeLesson?.title || "Select a Lesson"} 
          </div> 
          <div className="shink-0">
            <button
              onClick={handleOpenModal}
              className="bg-[#141414] rounded-[75px] text-white text-[12px] md:text-[16px] font-medium leading-[100%] tracking-[-0.032px] px-[12px] md:px-[16px] py-[6px] md:py-[8px] flex items-center gap-x-2 md:gap-x-3"
            >
              <img
                src={editIcon}
                alt="editIcon"
                className="w-[16px] md:w-auto"
              />
              Create Notes
            </button>
          </div>
        </div>
      </div>

      {/* Tabs and Video List */}
      <div className="grid md:grid-cols-12 gap-4">
        {/* Tabs Section */}
        <div className="col-span-12 md:col-span-7 xl:col-span-8 pt-3 md:pt-8 order-2 md:order-1">
          <div className="bg-[#F5F5F5] rounded-[16px] w-full p-2">
            <div className="bg-white rounded-[16px] w-full p-2 flex flex-wrap justify-start items-center">
              {tabs.map((tab, index) => (
                <div
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={cx(
                    "py-2 px-2 md:px-4 cursor-pointer text-[12px] md:text-[16px] text-[#B9B9B9] font-normal border-b-2 border-transparent",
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
          </div>
          <div className="pt-6 text-left text-[14px] md:text-[16px]">
            {tabs[activeTab].content}
          </div>
        </div>

        {/* Video List Section */}
        <div className="col-span-12 md:col-span-5 xl:col-span-4 pt-8 md:border-l border-gray-200 md:pl-3 order-1 md:order-2">
          <div className="bg-[#F5F5F5] rounded-[8px] border-b border-[#0156D2] py-3 text-[14px] md:text-[16px] font-bold leading-[22px]">
            Videos
          </div>
          <VideoList
            sections={program?.sections}
            onLessonSelect={(lesson) => {
              setActiveLesson(lesson);
              scrollToTop();
            }}
            activeLesson={activeLesson}
          />
        </div>
      </div>

      {/* Notes Modal */}
      {isNoteModalOpen && (
        <CreateNoteModel
          isOpen={isNoteModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveNote}
          program={program}
        />
      )}
    </div>
   </div>
  );
};

export default GetStarted;
