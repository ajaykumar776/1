import React, { useState } from "react";
import FunctionalAssessment from "./FunctionalAssessment";
import taskone from "../../assets/images/taskone.svg";
import tasktwo from "../../assets/images/tasktwo.svg";
import taskthree from "../../assets/images/taskthree.svg";
import taskfour from "../../assets/images/taskfour.svg";
import emptyNote from "../../assets/images/noTemPlates.svg";

const TaskTemplates = ({ passedTasks }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [currentTask, setCurrentTask] = useState({})

  const handleOpenModal = (task) => {
    setCurrentTask(task)
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const images = [taskone, tasktwo, taskthree, taskfour];

  const colors = ["#68D29A", "#C0CB84", "#64AFD5", "#FAAE89"];

  const getBackgroundImage = (index) => {
    return images[index % images.length];
  };

  const getColorByIndex = (index) => {
    return colors[index % colors.length];
  };

  return (
    <div className="p-2 grid grid-cols-2 md:grid-cols-3 gap-8">
      {passedTasks?.length > 0 ? (
        passedTasks?.map((task, index) => (
          <div
            key={index}
            className="border-[0.75px] border-[#E0E0E0] rounded-2xl overflow-hidden flex flex-col"
          >
            <div
              className="h-[100px] flex flex-col justify-center items-center bg-center bg-cover"
              style={{
                backgroundImage: `url(${getBackgroundImage(index)})`,
              }}
            >
              <div className="w-10 h-10 bg-white rounded-full p-2">
                <svg
                  width="25"
                  height="25"
                  viewBox="0 0 25 25"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M16.4859 4.77686C16.4859 6.01255 15.4794 7.01904 14.2437 7.01904H10.7559C10.138 7.01904 9.57996 6.76991 9.17138 6.36133C8.7628 5.95276 8.51367 5.3947 8.51367 4.77686C8.51367 3.54116 9.52016 2.53467 10.7559 2.53467H14.2437C14.8616 2.53467 15.4196 2.7838 15.8282 3.19238C16.2368 3.60095 16.4859 4.15901 16.4859 4.77686Z"
                    fill={getColorByIndex(index)} // 🎨 fill color dynamic here
                  />
                  <path
                    d="M19.3059 5.55418C19.0766 5.36484 18.8176 5.21536 18.5385 5.10574C18.2495 4.99613 17.9605 5.22533 17.9007 5.52429C17.5619 7.22835 16.0572 8.51387 14.2435 8.51387H10.7556C9.75911 8.51387 8.82238 8.12522 8.11484 7.41769C7.59665 6.89949 7.2379 6.24179 7.09839 5.53425C7.03859 5.23529 6.73964 4.99613 6.45064 5.11571C5.29467 5.58408 4.52734 6.6404 4.52734 8.763V18.4791C4.52734 21.4687 6.31113 22.4653 8.51345 22.4653H16.4857C18.688 22.4653 20.4718 21.4687 20.4718 18.4791V8.763C20.4718 7.13866 20.0234 6.14213 19.3059 5.55418ZM8.51345 12.7491H12.4996C12.9081 12.7491 13.247 13.0879 13.247 13.4965C13.247 13.9051 12.9081 14.2439 12.4996 14.2439H8.51345C8.10488 14.2439 7.76606 13.9051 7.76606 13.4965C7.76606 13.0879 8.10488 12.7491 8.51345 12.7491ZM16.4857 18.23H8.51345C8.10488 18.23 7.76606 17.8912 7.76606 17.4826C7.76606 17.074 8.10488 16.7352 8.51345 16.7352H16.4857C16.8943 16.7352 17.2331 17.074 17.2331 17.4826C17.2331 17.8912 16.8943 18.23 16.4857 18.23Z"
                    fill={getColorByIndex(index)} // 🎨 fill color dynamic here
                  />
                </svg>
              </div>
              <div className="text-base md:text-sm font-semibold p-3 ">
                Task {index + 1}
              </div>
            </div>

            <div className="p-4 flex-grow flex flex-col justify-between">
              <h2 className="text-[16px] font-semibold line-clamp-2">
                {" "}
                {task.title}{" "}
              </h2>
              <button
                onClick={() => handleOpenModal(task)}
                className="bg-[#141414] text-white w-full text-center rounded-full py-1 mt-2"
              >
                View
              </button>
            </div>
            
          </div>
        ))
      ) : (
        <div className="col-span-4">
          <EmptyTask />
        </div>
      )}

      {isModalOpen && (
        <FunctionalAssessment
          onClose={handleCloseModal}
          templates={currentTask?.taskTemplate}
          samples={currentTask?.taskSampleDocument}
          task={currentTask}
        />
      )}
    </div>
  );
};

export default TaskTemplates;

const EmptyTask = () => {
  return (
    <div className="w-full mx-auto text-black flex justify-center items-center flex-col py-14 space-y-5">
      <img src={emptyNote} alt="emptyNote" className="object-contain" />
      <h2 className="text-[16px] font-bold leading-[135%]">
        No Task Templates
      </h2>
      <div className="text-[#525252] text-[14px] font-normal leading-[24px] text-center">
        Task Templates are not applicable currently
      </div>
    </div>
  );
};
