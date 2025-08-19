import ArrowRight from "assets/IconComponents/ArrowRight";
import cx from "classnames";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import onNotes from "../../assets/images/noNotes.svg";
import PopupModal from "components/shared/PopUpModel";
import cancelNoteImg from "../../assets/images/cancelNoteImg.svg";
import downloadsuccess from "../../assets/images/DownloadSucces.svg";
import DownArrow from "assets/IconComponents/DownArrow";
import {createNote, getMyNotes, updateNote, deleteNote} from "../../services/growth_api";
import { useToast } from "components/shared/ToastManager";
import useModalScrollLock from "hooks/useModalScrollLock";

const CreateNoteModel = ({ isOpen, onClose, program }) => {
  const navigate = useNavigate();
  const [selectedNote, setSelectedNote] = useState(null);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [myNotes, setMyNotes] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const showToast = useToast

  const isContentValid = noteContent.length >= 20;
  useModalScrollLock(isOpen);

  useEffect(() => {
    if (!program?._id) return;
    
    const fetchNotes = async () => {
      try {
        const response = await getMyNotes({
          growth_program_id: program._id
        });
        setMyNotes(response?.response?.notes || []);
      } catch (error) {
        console.error("Error fetching notes:", error);
      }
    };

    fetchNotes();
  }, [program?._id]);

  const handleSave = async () => {

    if (!noteTitle.trim() || !noteContent.trim()) {
      alert("Both title and content are required!");
      return;
    }
  
    const noteData = {
      title: noteTitle,
      description: noteContent,
      // module_type: "General",
      growth_program_id: program?._id,
    };
  
    try {
      if (isEditing && selectedNote) {
        await updateNote(selectedNote._id, noteData);
      } else {
        await createNote(noteData);
      }
      
      const updatedNotes = await getMyNotes({
        growth_program_id: program._id
      });
      setMyNotes(updatedNotes?.response?.notes || []);
      setNoteTitle("");
      setNoteContent("");
      setSelectedNote(null);
      setIsEditing(false);
      // setShowSuccessModal(true);
    } catch (error) {
      console.error("Error saving note:", error);
      showToast("Failed to save note. Please try again." ,  error);
    }
  };

  const handleDelete = async () => {
    if (!selectedNote) return;

    try {
      await deleteNote(selectedNote._id);
      const updatedNotes = await getMyNotes({
        growth_program_id: program._id
      });
      setMyNotes(updatedNotes?.response?.notes || []);
      setNoteTitle("");
      setNoteContent("");
      setSelectedNote(null);
      setIsEditing(false);
      setShowDeleteModal(false);
      // setShowSuccessModal(true);
    } catch (error) {
      console.error("Error deleting note:", error);
      showToast("Failed to delete note. Please try again." , error);
    }
  };

  const handleCancel = () => {
    if (noteTitle.trim() === '' && noteContent.trim() === '') {
      confirmCancel();
      return;
    }
    setShowCancelModal(true);
  }

  const confirmCancel = () => {
    setNoteTitle("");
    setNoteContent("");
    setShowCancelModal(false);
    setSelectedNote(null);
    setIsEditing(false);
    onClose();
  };

  const openNotes = (note) => {
    setSelectedNote(note);
    setNoteTitle(note.title);
    setNoteContent(note.description);
    setIsEditing(true);
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className={cx(
          "fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50",
          {
            "!hidden": showCancelModal || showSuccessModal || showDeleteModal,
          }
        )}
      >
        <div className="bg-white  md:rounded-[8px] w-full h-full my-3 md:my-0 md:max-w-[830px]  md:h-auto grid grid-cols-1 md:grid-cols-12 gap-x-3 m-0 md:m-5 overflow-hidden">
          {/* Sidebar */}
          <div className="relative col-span-4 border-r hidden md:block">
            <div className="text-[#8F8F8F] font-[16px] text-left px-[24px] pt-[24px] line-clamp-2">
              {program?.title} - Program Notes
            </div>
            <div className="my-2 min-h-[400px] max-h-[400px] px-[24px] overflow-y-auto">
              {myNotes.length > 0 ? (
                myNotes.map((note, index) => (
                  <div
                    key={index}
                    className={cx("bg-[#E9EFFF] rounded-[8px] text-left p-2 mb-2 cursor-pointer", {
                      "border-2 border-[#5278FF]": selectedNote?._id === note._id
                    })}
                    onClick={() => openNotes(note)}
                  >
                    <h1 className="text-[14px] font-bold line-clamp-1">{note.title} </h1>
                    <p className="text-gray-700 text-sm line-clamp-3">{note.description}</p>
                  </div>
                ))
              ) : (
                <p className="flex justify-center items-center">
                  <img
                    src={onNotes}
                    alt="onNotes"
                    className="object-contain mt-20"
                  />
                </p>
              )}
            </div>
            <div className="border-t py-5 text-center">
              <span
                onClick={() => navigate("/growth#my-notes")}
                className="text-[#5278FF] inline-flex text-[16px] font-medium justify-center items-center gap-x-2 cursor-pointer"
              >
                View All Notes <ArrowRight />
              </span>
            </div>
          </div>

          {/* Main Content */}
          <div className="col-span-12 md:col-span-8 relative p-4 md:p-3">
            <div className="flex justify-between items-center mb-4">
              <div className="text-[16px] font-medium flex items-center gap-3">
                <div onClick={handleCancel} className="md:hidden">
                  <DownArrow className="rotate-90" />
                </div>
                Notes
              </div>
              {isEditing && (
                <button
                  className={cx(
                    "inline text-[16px] leading-[100%] tracking-[-0.032px] font-medium rounded-[75px] py-[12px] px-[24px] bg-[#141414] text-white"
                  )}
                  onClick={() => {
                    setNoteTitle("");
                    setNoteContent("");
                    setIsEditing(false);
                  }}
                >
                  + Add New Note
                </button>
              )}
            </div>
            <form className="my-2">
              <input
                type="text"
                placeholder="Type Heading"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                className="w-full p-3 outline-none font-normal mb-1"
              />
              <div className="text-left">
                <span className="text-[10px] pl-3">Minimum 20 characters</span>
              </div>
              <textarea
                placeholder="Type notes"
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                className="w-full outline-none rounded-[10px] p-3 text-[16px] font-normal leading-[135%] tracking-[-0.032px] resize-none"
                rows="12"
              />
            </form>
            <div className="absolute bottom-1 md:bottom-4 right-0 md:right-4 w-full md:px-4">
              <div className="flex justify-end space-x-3 mr-4">
                <button
                  className="inline border border-[#141414] text-[16px] leading-[100%] tracking-[-0.032px] font-medium rounded-[75px] py-[12px] px-[24px]"
                  onClick={() => handleCancel()}
                >
                  Cancel
                </button>
                {isEditing && (
                  <button
                    className="inline border border-[#FF4D4D] bg-[#FF4D4D] text-white text-[16px] leading-[100%] tracking-[-0.032px] font-medium rounded-[75px] py-[12px] px-[24px]"
                    onClick={() => setShowDeleteModal(true)}
                  >
                    Delete
                  </button>
                )}
                <button
                  className={cx(
                    "inline border border-[#141414] text-[16px] leading-[100%] tracking-[-0.032px] font-medium rounded-[75px] py-[12px] px-[24px]",
                    {
                      "bg-[#141414] text-white": isContentValid,
                      "bg-gray-200 text-gray-500 cursor-not-allowed": !isContentValid
                    }
                  )}
                  onClick={isContentValid ? async (e) => {
                    const button = e.currentTarget;
                    button.disabled = true;
                    try {
                      await handleSave();
                    } finally {
                      button.disabled = false;
                    }
                  } : undefined}
                  disabled={!isContentValid}
                >
                  {isEditing ? 'Update' : 'Save'}
                </button>
              </div>
              <div className="bg-[#E6EEFB] w-full mt-4 h-12 flex md:hidden items-center justify-center">
                <span
                  onClick={() => navigate("/growth")}
                  className="text-[#5278FF] inline-flex text-[14px] font-medium justify-center items-center gap-x-2 cursor-pointer"
                >
                  View All Notes <ArrowRight />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PopupModal for Cancel Confirmation */}
      <PopupModal
        image={cancelNoteImg}
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        title="Are you sure you want to cancel this note?"
        text="Any unsaved changes will be lost."
        buttonText="Yes, Cancel"
        buttonOnClick={confirmCancel}
        secondaryButtonText="No, Go Back"
        secondaryButtonOnClick={() => setShowCancelModal(false)}
        backgroundColor="bg-gradient-to-b from-white to-[#FFE8C5]"
      />

      {/* PopupModal for Delete Confirmation */}
      <PopupModal
        image={cancelNoteImg}
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Are you sure you want to delete this note?"
        text="This action cannot be undone."
        buttonText="Yes, Delete"
        buttonOnClick={handleDelete}
        secondaryButtonText="No, Go Back"
        secondaryButtonOnClick={() => setShowDeleteModal(false)}
        backgroundColor="bg-gradient-to-b from-white to-[#FFE8C5]"
      />

      {/* PopupModal for Success Confirmation */}
      <PopupModal
        image={downloadsuccess}
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title={isEditing ? "Note Updated Successfully!" : "Note Saved Successfully!"}
        text="Great job! Keep building your knowledge base with valuable insights and reflections."
        buttonText="Close"
        buttonOnClick={() => {
          setShowSuccessModal(false);
          onClose();
        }}
        backgroundColor="bg-gradient-to-b from-white to-[#F2FFE1]"
      />
    </>
  );
};

export default CreateNoteModel;
