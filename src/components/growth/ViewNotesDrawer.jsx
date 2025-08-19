import React, { useState } from "react";
import cx from "classnames";
import ConfirmationCancelModal from "./ConfirmationCancelModal";
import CreateSuccessModal from "./CreateSuccessModal"; 
import DownArrow from "assets/IconComponents/DownArrow";
import { deleteNote, updateNote } from "services/growth_api";

const ViewNotesDrawer = ({ note, isOpen, onClose }) => {
  const [isClosing, setIsClosing] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [editedNote, setEditedNote] = useState({
    title: note.title,
    description: note.description
  });

  const handleClose = () => {
    if (isEditing) {
      setShowConfirmation(true);
    } else {
      setIsClosing(true);
      setTimeout(() => {
        onClose();
        setIsClosing(false);
      }, 500);
    }
  };

  const handleCancel = () => {
    if (isEditing) {
      if(note.title !== editedNote.title || note.description !==  editedNote.description){
        setShowConfirmation(true);
      }else{
        setShowConfirmation(false);
        setTimeout(() => {
          handleClose();
        }, 500);
      }
    } else {
      handleClose();
    }
  };

  const confirmCancel = () => {
    setShowConfirmation(false);
    setIsEditing(false);
    setEditedNote({
      title: note.title,
      description: note.description
    });
    handleClose();
  };

  const cancelAction = () => {
    setShowConfirmation(false);
  };

  const successCancel = () => {
    setIsDelete(false);
    setShowSuccess(false);
    handleClose();
  };

  const successDelete = () => {
    setIsDelete(false);
    setShowConfirmation(false);
    setShowSuccess(false);
    setIsClosing(false);
    onClose();
  }

  const handleEditClick = () => {
    setIsDelete(false);
    setIsEditing(true);
  };

  const confirmDelete = () => {
    setIsDelete(true);
    setShowConfirmation(true);
  }

  const handleDeleteClick = async () => {
    try {
      const response = await deleteNote(note._id);
      if (response.status) {
        successDelete();
      } else {
        console.error("Failed to delete note");
      }
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedNote(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    try {
      const response = await updateNote(note._id, editedNote);
      if (response.status) {
        setShowSuccess(true);
        setIsEditing(false);
      } else {
        console.error("Failed to update note");
      }
    } catch (error) {
      console.error("Error saving note:", error);
    }
  };

  return (
    <>
      <div
        className={cx(
          "drawer fixed top-0 right-0 w-full md:w-[500px] bg-[#f2f4f6] p-[30px] shadow-md h-screen z-50",
          {
            "drawer-open": isOpen && !isClosing,
            "drawer-closed": !isOpen || isClosing,
            hidden: showConfirmation || showSuccess,
          }
        )}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[24px] font-bold flex items-center gap-x-4">
            <div onClick={handleClose} className="md:hidden">
              <DownArrow className="rotate-90" />
            </div>
            {isEditing ? 'Edit' : 'View'} Notes
          </h2>
          {!isEditing && (
            <div className="flex gap-2">
              <button
                className="bg-[#141414] text-white rounded-full py-1 px-4 text-[14px] font-medium"
                onClick={handleEditClick}
              >
                Edit
              </button>
              <button
                className="bg-red-500 text-white rounded-full py-1 px-4 text-[14px] font-medium"
                onClick={confirmDelete}
              >
                Delete
              </button>
            </div>
          )}
        </div>

        <form className="space-y-4 my-10" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1">
            <label className="text-[16px] font-medium leading-[100%]">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={isEditing ? editedNote.title : note.title}
              onChange={handleInputChange}
              placeholder="Note Title"
              className="w-full outline-none rounded-[10px] px-4 border border-[#E0E0E0] p-2 text-[16px] font-normal leading-[135%] tracking-[-0.032px] focus:border-[#141414]"
              disabled={!isEditing}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[16px] font-medium leading-[100%] mb-2">
              Notes
            </label>
            <textarea
              name="description"
              className="w-full outline-none rounded-[10px] border border-[#E0E0E0] p-4 text-[16px] font-normal leading-[135%] tracking-[-0.032px] resize-none focus:border-[#141414]"
              rows="8"
              value={isEditing ? editedNote.description : note.description}
              onChange={handleInputChange}
              disabled={!isEditing}
            />
          </div>

          {note.programName && note.programName !== "General" && (
            <div className="space-y-1">
              <label className="text-[16px] font-medium leading-[100%]">
                Program Name
              </label>
              <input
                type="text"
                value={note.programName}
                className="w-full outline-none rounded-[10px] px-4 border border-[#E0E0E0] p-2 text-[16px] font-normal leading-[135%] tracking-[-0.032px]"
                disabled
              />
            </div>
          )}

          {note.videoName && (
            <div className="space-y-1">
              <label className="text-[16px] font-medium leading-[100%]">
                Video Name
              </label>
              <input
                type="text"
                value={note.videoName}
                className="w-full outline-none rounded-[10px] px-4 border border-[#E0E0E0] p-2 text-[16px] font-normal leading-[135%] tracking-[-0.032px]"
                disabled
              />
            </div>
          )}

          {isEditing && (
            <div className="flex gap-4 absolute bottom-10 w-[calc(100%-60px)]">
              <button
                type="button"
                onClick={handleCancel}
                className="bg-[#fff] border-2 border-[#141414] py-[12px] px-[24px] text-[#141414] text-[16px] font-semibold tracking-[-0.032px] rounded-[75px]"
              >
                Cancel
              </button>
              <button
                className="bg-[#141414] text-white rounded-[75px] py-[12px] px-[24px] text-[16px] font-semibold tracking-[-0.032px]"
                onClick={handleSave}
              >
                Save
              </button>
            </div>
          )}

          {!isEditing && (
            <div className="flex justify-start gap-4 absolute bottom-10">
              <button
                type="button"
                onClick={handleClose}
                className="bg-[#fff] border-2 border-[#141414] py-[12px] px-[24px] text-[#141414] text-[16px] font-semibold tracking-[-0.032px] rounded-[75px]"
              >
                Close
              </button>
            </div>
          )}
        </form>
      </div>

      {showConfirmation && (
        <ConfirmationCancelModal
          isOpen={showConfirmation}
          onConfirm={isDelete ? handleDeleteClick : confirmCancel}
          onCancel={cancelAction}
          type={isDelete ? 'delete' : 'cancel'}
        />
      )}

      {showSuccess && (
        <CreateSuccessModal
          isOpen={isDelete ? successDelete : showSuccess}
          onClose={() => setShowSuccess(false)}
          onCancel={successCancel}
          type={isDelete ? 'deleted' : 'updated'}
        />
      )}


    </>
  );
};

export default ViewNotesDrawer;
