
import { useEffect } from "react";

// Custom Hook to Disable Body Scroll
const useDisableScroll = (isModalOpen) => {
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto'; // Clean up
    };
  }, [isModalOpen]);
};

export default useDisableScroll;
