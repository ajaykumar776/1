import { useEffect } from 'react';
import Cookies from "js-cookie"


const ZoomMeeting = () => {

  const API_URL = process.env.REACT_APP_QL_API_URL

  const queryParams = new URLSearchParams(window.location.search);
  const eventId = queryParams.get("eventId") || "";
  useEffect(() => {
    // Load all Zoom SDK scripts dynamically
    const scripts = [
      'https://source.zoom.us/3.12.0/lib/vendor/react.min.js',
      'https://source.zoom.us/3.12.0/lib/vendor/react-dom.min.js',
      'https://source.zoom.us/3.12.0/lib/vendor/redux.min.js',
      'https://source.zoom.us/3.12.0/lib/vendor/redux-thunk.min.js',
      'https://source.zoom.us/3.12.0/lib/vendor/lodash.min.js',
      'https://source.zoom.us/zoom-meeting-3.12.0.min.js'
    ];

    let loadedScripts = [];

    scripts.forEach(src => {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      document.body.appendChild(script);
      loadedScripts.push(script);
    });

    // Delay SDK init until it's fully loaded
    const interval = setInterval(() => {
      if (window.ZoomMtg) {
        window.ZoomMtg.setZoomJSLib('https://source.zoom.us/3.12.0/lib', '/av');
        window.ZoomMtg.preLoadWasm();
        window.ZoomMtg.prepareWebSDK();
        window.ZoomMtg.i18n.load('en-US');
        window.ZoomMtg.i18n.reload('en-US');
        clearInterval(interval);
      }
    }, 300);

    return () => {
      loadedScripts.forEach(script => document.body.removeChild(script));
    };
  }, []);

  const getSignature = () => {
    const authEndpoint = API_URL +'/events/assign-zoom-link';
    const auth = Cookies.get("ql_token")

    fetch(authEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + auth
      },
      body: JSON.stringify({
        eventId
      })
    })
      .then((res) => res.json())
      .then((data) => {
        if(data.status){
          startMeeting(data.response);
        }
      })
      .catch((err) => console.error(err));
  };

  const startMeeting = (data) => {
    const ZoomMtg = window.ZoomMtg;

    document.getElementById('zmmtg-root').style.display = 'block';

    ZoomMtg.init({
      leaveUrl: window.location.origin,
      patchJsMedia: true,
      leaveOnPageUnload: true,
      success: () => {
        ZoomMtg.join({
          signature: data.signature,
          sdkKey: data.sdkKey,
          meetingNumber: data.meetingId,
          passWord: data.password,
          userName: data.name,
          userEmail: data.email,
          tk: '',
          zak: '',
          success: (res) => console.log('Join Success:', res),
          error: (err) => console.error('Join Error:', err)
        });
      },
      error: (err) => console.error('Init Error:', err)
    });
  };

  useEffect(() => {
    getSignature();
  }, []);

  return (
    <main>
      <div id="zmmtg-root"></div>
    </main>
  );
};

export default ZoomMeeting;
