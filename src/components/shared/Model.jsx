import React, { useEffect } from "react";
import crossSymbol from "../../assets/icons/crossSymbol.png";

const Modal = ({ isOpen, onClose, title, children, isCross = true, maxWidth = "500px" , className }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const handleModalClick = (e) => {
    e.stopPropagation(); // Prevent click event propagation
  };

  if (!isOpen) return null; // Don't render the modal if it's not open

  return (
    <div
      className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50"
      onClick={onClose} // Close the modal when clicking outside
    >
      <div
        className={`bg-white m-2  rounded-lg relative  overflow-hidden ${className}`}
        onClick={handleModalClick} // Prevent closing on click inside modal
        style={{ maxWidth }} // Apply dynamic max-width here
      >
        {/* Optional Cross Icon */}
        {isCross && (
          <div className="flex justify-end mt-5 mr-5">
            <img
              onClick={onClose}
              src={crossSymbol}
              alt="crossSymbol"
              className="object-contain cursor-pointer w-[15px] h-[15px] hover:scale-110"
            />
          </div>
        )}
        <div className="">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
