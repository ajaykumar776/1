import React, { useState } from "react";
import cx from "classnames";
import ConfirmationCancelModal from "./ConfirmationCancelModal";
import CreateSuccessModal from "./CreateSuccessModal";
import DownArrow from "assets/IconComponents/DownArrow";
import { createNote } from "services/growth_api";

const CreateNoteDrawer = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    title: "",
    text: ""
  });
  const [isClosing, setIsClosing] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Remove starting spaces
    const newValue = value.replace(/^\s+/, '');
  
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.text.length < 20) {
      alert("Please write at least 20 characters.");
      return;
    }

    try {
      setLoading(true);
      const response = await createNote({
        title: formData.title,
        description: formData.text,
        module_type: "General"
      });

      if (response.status) {
        setShowSuccess(true);
      } else {
        alert("Failed to create note.");
      }
    } catch (error) {
      console.error("Error creating note:", error);
      alert("An error occurred while creating the note.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if(formData.text != '' || formData.title != ''){
      setShowConfirmation(true);
    }else{
      confirmCancel()
    }
  }
  const confirmCancel = () => {
    setShowConfirmation(false);
    handleClose();
  };
  const cancelAction = () => setShowConfirmation(false);
  const successCancel = () => {
    setShowSuccess(false);
    handleClose();
  };

  const isSubmitDisabled = !formData.title || formData.text.length < 20 || loading;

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
        <h2 className="text-[24px] font-bold flex items-center gap-x-4">
          <div onClick={handleCancel} className="md:hidden">
            <DownArrow className="rotate-90" />
          </div>
          Create New Notes
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 my-10">
          <div className="space-y-1">
            <label className="text-[16px] font-medium leading-[100%]">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Note Title"
              className="w-full outline-none rounded-[10px] px-4 border border-[#E0E0E0] p-2 text-[16px] font-normal leading-[135%] tracking-[-0.032px] focus:border-[#141414]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[16px] font-medium leading-[100%] mb-2">
              Type your Notes <span className="text-[#EB4143]">*</span>
            </label>
            <textarea 
              name="text"
              placeholder="Type your notes (minimum 20 characters) "
              className="w-full outline-none rounded-[10px] border border-[#E0E0E0] p-4 text-[16px] font-normal leading-[135%] tracking-[-0.032px] resize-none focus:border-[#141414]"
              rows="8"
              value={formData.text}
              onChange={handleInputChange}
            />
            {formData.text.length < 20 && (
              <p className="text-red-500 text-sm">
                You need at least 20 characters in the note.
              </p>
            )}
          </div>

          <div className="flex justify-start gap-4 absolute bottom-10">
            <button
              type="button"
              onClick={handleCancel}
              className="bg-[#fff] border-2 border-[#141414] py-[12px] px-[24px] text-[#141414] text-[16px] font-semibold tracking-[-0.032px] rounded-[75px]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitDisabled}
              className={cx(
                "py-[12px] px-[24px] text-[16px] font-semibold tracking-[-0.032px] rounded-[75px]",
                {
                  "bg-[#E0E0E0] text-[#7A7A7A]": isSubmitDisabled,
                  "bg-[#141414] text-white hover:opacity-90": !isSubmitDisabled
                }
              )}
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>

      {showConfirmation && (
        <ConfirmationCancelModal
          isOpen={showConfirmation}
          onConfirm={confirmCancel}
          onCancel={cancelAction}
          type="cancel"
        />
      )}

      {showSuccess && (
        <CreateSuccessModal
          isOpen={showSuccess}
          onClose={() => setShowSuccess(false)}
          onCancel={successCancel}
        />
      )}
    </>
  );
};

export default CreateNoteDrawer;
