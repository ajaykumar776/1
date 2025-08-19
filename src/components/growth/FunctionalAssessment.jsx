import React, { useState } from "react";
import cx from "classnames";
import downloadSymbol from "../../assets/icons/downloadSymbol.svg";
import emptyNote from "../../assets/images/noTemPlates.svg";

const FunctionalAssessment = ({ onClose, templates, samples, task }) => {
  const [activeTab, setActiveTab] = useState(0);

  const handleDownload = async (taskUrl) => {
    try {
      const response = await fetch(taskUrl, {
        method: 'GET',
        mode: 'cors',
      });
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = decodeURIComponent( taskUrl.split('/').pop() ) || 'download.pdf'; // Extract filename from URL or use default
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url); // Clean up
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  // Tabs data
  const tabs = [
    { title: "Task templates", content: <EmtpyTemplates templates={templates} handleDownload={handleDownload} /> },
    { title: "Samples", content: <TaskCard tasks={samples} handleDownload={handleDownload}/> },
  ];

  // Text handling with truncation logic
  const text =
    "Do Speaker testing beforehand to ensure that the video is audible. Please make sure that you and your Team are seated in a quiet area during the Webinar. Do Speaker testing beforehand to ensure that the video is audible. Please make sure that you and your Team are seated in a quiet area during the Webinar."; // Replace with dynamic text if needed

  const [isExpanded, setIsExpanded] = useState(false);
  const characterLimit = 150;

  const toggleText = () => {
    setIsExpanded(!isExpanded);
  };

  const displayedText = isExpanded
    ? text
    : text.length > characterLimit
    ? `${text.slice(0, characterLimit)}...`
    : text;




  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-0 p-10 shadow-lg relative w-full max-w-[553px] h-full md:max-h-[80%] overflow-y-auto md:rounded-[16px]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#000] hover:text-gray-600 bg-[#EBEBEB] rounded-full w-[40px] h-[40px]"
        >
          ✕
        </button>
        <h2 className="text-[16px] md:text-[24px] font-bold mb-4 leading-[40px]">{task?.title}</h2>

        {/* Text with View More/ View Less functionality */}
        <div>
          <p className="text-[14px] md:text-[16px] text-[#666666] font-medium mb-6 border-b pb-3 hidden">
            {displayedText}{" "}
            <span>
              {text.length > characterLimit && (
                <button
                  onClick={toggleText}
                  className="text-[#5278FF] text-[14px] font-medium cursor-pointer"
                >
                  {isExpanded ? "View Less" : "View More"}
                </button>
              )}
            </span>
          </p>
        </div>

        {/* Additional Info */}
        <div className="bg-[#E8F8F3] rounded-[8px] px-[20px] py-[12px]">
          <p className="text-[#0E6449] text-[14px] md:text-[16px] font-normal leading-[135%]">
            Check this- Download your task templates and fill them in. Also check out the Samples for reference.
          </p>
        </div>

        {/* Tabs for Task Templates and Samples */}
        <div className="w-full flex justify-start items-center mt-2">
          {tabs.map((tab, index) => (
            <div
              key={index}
              onClick={() => setActiveTab(index)}
              className={cx(
                "py-2 cursor-pointer text-[#A3A3A3] mr-4 border-b-2 border-transparent text-[14px] md:text-[16px] leading-[20px] font-normal",
                {
                  "!text-[#141414] font-bold border-b-2 !border-[#141414]": activeTab === index,
                }
              )}
            >
              <span className="">{tab.title}</span>
            </div>
          ))}
        </div>
        <div className="tab-content mt-4 text-left max-h-[200px] overflow-y-scroll">{tabs[activeTab].content} </div>
      </div>
    </div>
  );
};

export default FunctionalAssessment;

const TaskCard = ({ tasks, handleDownload }) => {
  return (
    <div>

      {tasks?.map((task, index) => (
        <div
          key={index}
          className="bg-[#E6EEFB] rounded-lg p-4 flex justify-between items-center my-2"
        >
          {/* Task Name */}
          <div className="text-[14px] font-semibold leading-[135%]">Task & Templates {index + 1}</div>

          {/* Download Button */}
          <div className="flex w-[160px] justify-center items-center rounded-full border text-[14px] border-[#000] py-1 gap-x-1 cursor-pointer" onClick={() => handleDownload(task)}>
            <img
              src={downloadSymbol}
              alt="downloadSymbol"
              className="object-contain"
            />
            <span>Download</span>
          </div>
        </div>
      ))}
    </div>
  );
};

const EmtpyTemplates = ({ templates, handleDownload }) => {
  if (templates.length > 0) {
    return (
      <div>
        {templates?.map((template, index) => (
          <div
            key={index}
            className="bg-[#E6EEFB] rounded-lg p-4 flex justify-between items-center my-2"
          >
            {/* Task Name */}
            <div className="text-[14px] font-semibold leading-[135%]">
              Task & Templates {index + 1}
            </div>

            {/* Download Button */}
            <div
              className="flex w-[160px] justify-center items-center rounded-full border text-[14px] border-[#000] py-1 gap-x-1 cursor-pointer"
              onClick={() => handleDownload(template)}
            >
              <img src={downloadSymbol} alt="downloadSymbol" className="object-contain" />
              <span>Download</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full mx-auto text-black flex justify-center items-center flex-col py-14 space-y-5">
      <img src={emptyNote} alt="emptyNote" className="object-contain" />
      <h2 className="text-[16px] font-bold leading-[135%]">No Task Templates</h2>
      <div className="text-[#525252] text-[14px] font-normal leading-[24px] text-center">
        Task Templates are not applicable currently
      </div>
    </div>
  );
};
