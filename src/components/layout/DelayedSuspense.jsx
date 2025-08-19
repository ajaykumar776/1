import React, { useEffect, useState } from "react";

const DelayedSuspense = ({ fallback, delay = 500, children }) => {
  const [showFallback, setShowFallback] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowFallback(false);
    }, delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  return (
    <React.Suspense fallback={fallback}>
      {showFallback ? fallback : children}
    </React.Suspense>
  );
};

export default DelayedSuspense;
