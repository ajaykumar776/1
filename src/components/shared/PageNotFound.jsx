

import React, { useEffect, useState } from "react";

import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
// import pageNoteFound from "../images/pageNotFound.svg";

const PageNotFound = () => {
  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);

  const [countdown, setCountdown] = useState(5); // Timer starts from 5 seconds
  const navigate = useNavigate();

  // Timer Logic
  useEffect(() => {
    if (c_user) {
      const timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);

      // Auto redirect after 5 seconds
      const autoRedirect = setTimeout(() => {
        navigate("/home"); // Redirect to homepage
      }, 5000);

      // Cleanup intervals when the component unmounts
      return () => {
        clearInterval(timer);
        clearTimeout(autoRedirect);
      };
    }
  }, [c_user, navigate]);

  // Handle immediate redirection on button click
  const handleRedirect = () => {
    navigate("/home"); // Redirect to homepage
  };

  return (
    <>
      <div className="p-6 ">
        <div className="min-h-[85vh] flex items-center justify-center">
          <div className="text-center space-y-4 ">
            {/* <img
              src={pageNoteFound}
              alt="Page Not Found"
              className="mx-auto mb-4"
            /> */}
            <h1 className="text-[16px] font-semibold">
              Where did that page go?
            </h1>
            <p className="text-sm opacity-50">
              Sorry! Looks like that page has gotten lost.
            </p>
            {c_user && (
              <button
                onClick={handleRedirect}
                className="mt-4 inline-block px-4 text-black py-2 rounded-full"
              >
                Back to home in {countdown}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default PageNotFound;
