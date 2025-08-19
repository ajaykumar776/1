import { useEffect } from "react";

const useModalScrollLock = (isOpen) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"; // Disable scrolling
    } else {
      document.body.style.overflow = ""; // Enable scrolling
    }

    return () => {
      document.body.style.overflow = ""; // Ensure scrolling resets
    };
  }, [isOpen]);
};

export default useModalScrollLock;
