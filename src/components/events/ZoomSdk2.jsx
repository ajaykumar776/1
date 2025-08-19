import { useEffect, useState } from 'react';
import { getZoomMeeting } from 'services/user_api';

let ZoomMtg;

const ZoomMeeting = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeZoom = async () => {
      try {
        // Dynamically import and initialize Zoom SDK
        ZoomMtg = (await import('@zoom/meetingsdk')).ZoomMtg;

        // Initialize Zoom SDK
        ZoomMtg.setZoomJSLib('https://source.zoom.us/3.12.0/lib', '/av');
        await ZoomMtg.preLoadWasm();
        await ZoomMtg.prepareWebSDK();

        // Set language
        ZoomMtg.i18n.load('en-US');
        ZoomMtg.i18n.reload('en-US');

        setIsLoading(false);
        const meetingLink = 'https://us04web.zoom.us/j/73556809848?pwd=jH5pobHr5EWX6b8PlOxbmA7YtzkX5x.1';

        // Meeting configuration
        const meetingConfig = {
          meetingNumber: meetingLink.split('/j/')[1].split('?')[0],
          passWord: meetingLink.split('pwd=')[1].split('&')[0],
          userName: 'Guest User',
          userEmail: 'guest@example.com', 
          role: 0, // 0 for attendee, 1 for host
          leaveUrl: window.location.origin,
          registrantToken: '',
          zakToken: ''
        };

        const startMeeting = (signature, sdkKey) => {
          // Show Zoom container
          document.getElementById('zmmtg-root').style.display = 'block';

          // Initialize with required parameters
          ZoomMtg.init({
            leaveUrl: meetingConfig.leaveUrl,
            disablePreview: true, // Enable preview
            disableRecord: true,
            disableJoinAudio: false,
            isSupportAV: true,
            disableInvite: true,
            disableCallOut: true,
            showMeetingHeader: true,
            success: () => {
              // Join meeting with required parameters
              ZoomMtg.join({
                signature: signature,
                sdkKey: sdkKey,
                meetingNumber: meetingConfig.meetingNumber,
                passWord: meetingConfig.passWord,
                userName: meetingConfig.userName,
                userEmail: meetingConfig.userEmail,
                tk: meetingConfig.registrantToken,
                zak: meetingConfig.zakToken,
                success: () => {
                  setIsLoading(false);
                },
                error: (error) => {
                  console.error('Failed to join meeting:', error);
                  setIsLoading(false);
                }
              });
            },
            error: (error) => {
              console.error('Failed to initialize Zoom:', error);
              setIsLoading(false);
            }
          });
        };

        try {
          // Get signature and SDK key from backend
          const { signature, sdkKey } = await getZoomMeeting({
            meetingNumber: meetingConfig.meetingNumber,
            role: meetingConfig.role
          });
          startMeeting(signature, sdkKey);
        } catch (error) {
          console.error('Failed to get meeting credentials:', error);
          setIsLoading(false);
        }

      } catch (error) {
        console.error('Failed to initialize Zoom SDK:', error);
        setIsLoading(false);
      }
    };

    initializeZoom();

    // Cleanup function
    return () => {
      if (ZoomMtg) {
        ZoomMtg.leaveMeeting({});
      }
      // Cleanup Zoom CSS/JS resources
      const zoomResources = document.querySelectorAll('link[href*="source.zoom.us"], script[src*="source.zoom.us"]');
      zoomResources.forEach(resource => resource.remove());
    };
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl">Loading Zoom Meeting...</div>
      </div>
    );
  }

  return (
    <div className="zoom-meeting-container">
      <div id="zmmtg-root"></div>
      <div className="meeting-overlay">
        <main>
          <h1>Connecting to Zoom Meeting...</h1>
          <div id="meetingSDKElement"></div>
        </main>
      </div>
      <style jsx>{`
        .zoom-meeting-container {
          position: relative;
          width: 100%;
          height: 100vh;
          background: #f4f4f4;
        }
        #zmmtg-root {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1000;
        }
        .meeting-overlay {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          z-index: 999;
        }
      `}</style>
    </div>
  );
};

export default ZoomMeeting;


// import { ZoomMtg } from "@zoom/meetingsdk";
// import { getZoomMeeting } from "services/user_api";

// ZoomMtg.preLoadWasm();
// ZoomMtg.prepareWebSDK();

// function ZoomMeeting() {
  
//   const meetingLink = 'https://us04web.zoom.us/j/73556809848?pwd=jH5pobHr5EWX6b8PlOxbmA7YtzkX5x.1';

//   // Meeting configuration
//   const meetingConfig = {
//     meetingNumber: '73556809848',
//     passWord: 'jH5pobHr5EWX6b8PlOxbmA7YtzkX5x.1',
//     userName: 'Guest User',
//     userEmail: 'guest@example.com',
//     role: 0, // 0 for attendee, 1 for host
//     leaveUrl: window.location.origin,
//     registrantToken: '',
//     zakToken: ''
//   };

//   // const sdkKey = "";
//   // const meetingNumber = "";
//   // const passWord = "";
//   // const role = 0;
//   // const userName = "React";
//   // const userEmail = "";
//   // const registrantToken = "";
//   // const zakToken = "";
//   // const leaveUrl = "http://localhost:5173";

//   const getSignature = async () => {
//     try {
//       const { signature, sdkKey } = await getZoomMeeting({
//         meetingNumber: meetingConfig.meetingNumber,
//         role: meetingConfig.role
//       });
//       startMeeting(signature, sdkKey)
//     } catch (e) {
//       console.log(e);
//     }
//   };

//   function startMeeting(signature, sdkKey) {
//     document.getElementById("zmmtg-root").style.display = "block";

//     ZoomMtg.init({
//       leaveUrl: meetingConfig.leaveUrl,
//       patchJsMedia: true,
//       leaveOnPageUnload: true,
//       success: (success) => {
//         console.log(success);
//         // can this be async?
//         ZoomMtg.join({
//           signature: signature,
//           sdkKey: sdkKey,
//           meetingNumber: meetingConfig.meetingNumber,
//           passWord: meetingConfig.passWord,
//           userName: meetingConfig.userName,
//           userEmail: meetingConfig.userEmail,
//           tk: meetingConfig.registrantToken,
//           zak: meetingConfig.zakToken,
//           success: (success: unknown) => {
//             console.log(success);
//           },
//           error: (error: unknown) => {
//             console.log(error);
//           },
//         });
//       },
//       error: (error: unknown) => {
//         console.log(error);
//       },
//     });
//   }

//   return (
//     <div className="App">
//       <main>
//         <h1>Zoom Meeting SDK Sample React</h1>
//         <button className="bg-blue-500 text-white p-2 rounded-md" onClick={getSignature}>Join Meeting</button>
//       </main>
//     </div>
//   );
// }

// export default ZoomMeeting;