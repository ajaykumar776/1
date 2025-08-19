import { useEffect, useCallback } from "react";

/**
 * Custom hook to detect clicks outside a specified element or elements.
 * @param {React.RefObject | React.RefObject[]} refs - Single or multiple refs to check.
 * @param {Function} callback - Function to execute when clicking outside.
 */
const useClickOutside = (refs, callback) => {
  const handleClickOutside = useCallback((event) => {
    // Normalize refs to always be an array
    const refList = Array.isArray(refs) ? refs : [refs];

    // Check if event target is inside any of the referenced elements
    if (refList.every((ref) => ref.current && !ref.current.contains(event.target))) {
      callback(); // Execute callback if clicked outside
    }
  }, [refs, callback]);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside); // Mobile support

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [handleClickOutside]);
};

export default useClickOutside;
