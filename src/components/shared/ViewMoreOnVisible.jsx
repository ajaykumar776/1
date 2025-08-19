import React, { useEffect, useRef } from "react";

const ViewMoreOnVisible = ({ 
  elementID = "PostsMainContent", 
  callBack = () => {}, 
  threshold = 0.01 
}) => {
  const triggerRef = useRef(null);

  useEffect(() => {
    const options = {
      root: null, // Use viewport instead of specific element
      rootMargin: '100px', // Load content slightly before it becomes visible
      threshold: threshold,
    };

    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry.isIntersecting) {
        callBack();
      }
    }, options);

    if (triggerRef.current) {
      observer.observe(triggerRef.current);
    }

    return () => {
      if (triggerRef.current) {
        observer.unobserve(triggerRef.current);
      }
    };
  }, [callBack, threshold]);

  return (
    <div
      ref={triggerRef}
      className="w-full max-w-[672px] px-4 mt-6 min-h-[48px] flex items-center justify-center"
      data-testid="load-more-trigger"
    >
      <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
};

export default ViewMoreOnVisible;