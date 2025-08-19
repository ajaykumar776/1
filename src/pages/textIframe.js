import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TextEmbed = ({ url }) => {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation(); 

  useEffect(() => {
    setIsLoading(true);
  }, [location]);

  const handleLoad = () => {
    setIsLoading(false);
  };

  return (
      <div className="bg-white max-w-[1220px] mx-auto">
        <div className="font-inter p-5 relative">
          {isLoading && (
            <div className="loading flex items-center justify-center h-screen absolute top-0 left-0 w-full bg-white  z-10">
              <div className="animate-spin rounded-full h-14 w-14 border-b-2 border-blue-500"></div>
            </div>
          )}

          <iframe
            src={url}
            width="100%"
            height="100vh"
            style={{ border: 'none', height: '100vh' }}
            onLoad={handleLoad}
            title="Embedded Content"
          />
        </div>
      </div>
  );
};

export default TextEmbed;
