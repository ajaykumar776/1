import { throttle } from 'lodash';
import React, { useEffect, useRef } from 'react';

const VideoPost = ({ video_url, adjustVideo = false }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const videoElement = videoRef.current;

    if (!videoElement) return;

    const observerCallback = throttle(([entry]) => {
      if (!videoElement) return;

      if (entry.isIntersecting) {
        // Only attempt to play if video is paused
        if (videoElement.paused) {
          const playPromise = videoElement.play();
          if (playPromise !== undefined) {
            playPromise.catch((error) => {
              // Ignore AbortError or other expected errors
              if (error.name !== 'AbortError') {
                console.error("Error playing video:", error);
              }
            });
          }
        }
      } else {
        // Only pause if video is playing
        if (!videoElement.paused) {
          videoElement.pause();
        }
      }
    }, 300); // 300ms throttle

    const observerOptions = {
      threshold: 0.5, // 50% of the video must be in view
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    observer.observe(videoElement);

    return () => {
      observer.unobserve(videoElement);
      observer.disconnect();
    };
  }, []);

  const videoType = video_url.split('.').pop();
  return (
    <div className={`"flex justify-center items-center  my-3 bg-transparent  py-3 overflow-hidden" , ${adjustVideo ? "w-[130px] h-[90px]" : "h-[300px] md:h-[380px]"}`}>
      {videoType?.toLowerCase() === 'mp4'  || videoType?.toLowerCase() === 'mov' || videoType?.toLowerCase() === 'mvk' || videoType?.toLowerCase() === 'quicktime' ? (
        <>
          <video controls width="100%" height="100%" className="w-full h-full" muted  controlsList="nodownload" ref={videoRef} >
            <source src={video_url} type="video/mp4" />
          </video>
        </>
      ) : videoType?.toLowerCase() === 'mov'  ? (
        // Attempting to use embed for QuickTime videos
        <>
          <object
            data={video_url}
            type="video/quicktime"
            className="w-full h-full"
            allowFullScreen
          >
            <embed
              src={video_url}
              type="video/quicktime"
          className="w-full h-full"
              allowFullScreen
          ref={videoRef}
            />
          </object>
        </>
      ) : (
        <div className="text-center text-red-500">
          This video format is not supported. Please provide a valid `.mp4` or `.mov` video.
        </div>
      )}
    </div>
  );
};

export default VideoPost;

