import React from 'react';

const VideoPlayer = () => {
  return (
    <div style={{ paddingTop: '56.25%', position: 'relative' }}>
      <iframe 
        src="https://app.tpstreams.com/embed/7yhhmk/96umXCzt9jG/?access_token=003dbedb-73b2-4125-94a9-0fb05df46c2d"
        style={{
          border: 0,
          maxWidth: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          height: '100%',
          width: '100%'
        }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        frameBorder="0"
      />
    </div>
  );
};

export default VideoPlayer;