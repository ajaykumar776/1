// App.js
import "./App.css";
import { BrowserRouter as Router } from "react-router-dom"; // Import BrowserRouter
import ToastProvider from "./components/shared/ToastManager";
import LoadingBar from "react-top-loading-bar";
import { useSelector } from "react-redux";
import { lazy, Suspense, useEffect, useRef } from "react";
import "./utils/sockets/socket"; // 🔥 Load socket connection globally
import { socket } from "./utils/sockets/socket";
import { ModalProvider, useModal } from "hooks/Modal";

const AllRoutes = lazy(() => import('./navigation/AllRoutes'));

// require('dotenv').config()

function App() {
  const { loading } = useSelector((state) => state.app);

  const loadingBarRef = useRef(null);

  useEffect(() => {
    socket.emit("registerUser", localStorage.getItem("userId"));
    if (loading) {
      loadingBarRef.current.continuousStart();
    } else {
      loadingBarRef.current.complete();
    }
  }, [loading]);



  return (
    <div className="App">
      <ToastProvider>
        <LoadingBar color="#FFD700" height={4} ref={loadingBarRef} />
        <Router>
          <ModalProvider>
            <Suspense
              fallback={<div className="text-center p-10">Loading...</div>}
            >
              <AllRoutes /> {/* All the routes will be handled here */}
            </Suspense>
          </ModalProvider>
        </Router>
      </ToastProvider>
    </div>
  );
}

export default App;
