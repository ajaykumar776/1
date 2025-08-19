import React, { useRef, useState } from "react";
import classNames from "classnames";
import useClickOutside from "hooks/useClickOutside";
import { formatDateTime } from "utils/helper";

export const ChatListItem = ({ chat, onDelete }) => {
  const dropdownRef = useRef(null);

  const { contact_name,createdAt,  unreadMessages, profile, lastMessage } =
    chat || {};
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const handleDeleteModalToggle = () => {
    setDeleteModalOpen(!deleteModalOpen);
  };
  useClickOutside(dropdownRef, () => setDeleteModalOpen(false));


  

const initials = contact_name
  .split(" ") // Split the name into an array of words
  .map((word) => word[0]) // Get the first letter of each word
  .join("") // Join them back together
  .toUpperCase(); // Convert the whole thing to uppercase


  


  return (
    <div key={chat.id} className="py-2 flex justify-between items-center  ">
      <div className="flex justify-start items-center gap-x-1 flex-1  ">
        <div
          className={classNames(
            "w-9 md:w-12 h-9 md:h-12 rounded-full overflow-hidden shrink-0 flex justify-center items-center gap-x-2",
            {
              "bg-gray-300": !profile,
            }
          )}
        >
          {profile ? (
            <img
              src={profile}
              alt="User"
              className="w-full h-full object-cover rounded-full border"
            />
          ) : (
            <div className="w-full h-full bg-[#FFD763] flex justify-center items-center rounded-full font-bold text-[#141414]">
              {/* {(contact_name?.[0] || "").toUpperCase()} */}
              {initials}
            </div>
          )}
        </div>

        <div className="text-left flex-1 flex flex-col gap-y-1 w-full ">
          <h1 className="text-[14px] md:text-base font-semibold leading-[20px] break-all line-clamp-1">
            {contact_name?.length > 22
              ? contact_name.slice(0, 22) + "..."
              : contact_name}
          </h1>
          <p className="text-[#3D3D3D] text-[12px] md:text-[14px] font-normal leading-[18px] break-all line-clamp-1">
            {lastMessage?.content?.length > 22
              ? lastMessage.content.slice(0, 22) + "..."
              : lastMessage?.content}
             
          </p>
        </div>
      </div>

      <div className="flex justify-end items-start mr-1 gap-x-3 shrink-0">
        <div className="flex flex-col items-end justify-end ">
          <div className="text-[#3D3D3D] text-[12px] font-normal">
            {createdAt ? formatDateTime(createdAt) : "00:00"}
          </div>
          {unreadMessages > 0 && (
            <div className="bg-green-500 text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
              {unreadMessages > 99 ? "99+" : unreadMessages}
            </div>
          )}
        </div>
        <div className="relative" ref={dropdownRef}>
          <div
            className="flex flex-col cursor-pointer  "
            onClick={handleDeleteModalToggle}
          >
            <div className="w-[3px] h-[3px] bg-[#3D3D3D] rounded-full"></div>
            <div className="w-[3px] h-[3px] bg-[#3D3D3D] rounded-full my-[2px]"></div>
            <div className="w-[3px] h-[3px] bg-[#3D3D3D] rounded-full"></div>
          </div>

          {/* Delete Modal */}
          {deleteModalOpen && (
            <div
              className={classNames(
                "absolute top-4 right-0 bg-white py-1 px-2 border rounded-md z-10 transform transition-all duration-300 ease-in-out",
                {
                  "scale-y-100 opacity-100": deleteModalOpen,
                }
              )}
            >
              <p
                className="text-[10px] font-normal cursor-pointer hover:text-red-500"
                onClick={() => onDelete(chat.id)}
              >
                Delete
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
