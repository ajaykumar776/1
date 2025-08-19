import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const AutoLogin = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const token = urlParams.get("token");
    if (token) {
        Cookies.set("ql_token", token);
        setTimeout(() => {
        console.log("i am inside..")
        window.location.href='/';
        }, 1000);
        console.log("i am inside..")
    }
  }, [location, navigate]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414] backdrop-blur-[2px] bg-opacity-50 h-full overflow-auto">
      <div className="p-10 relative text-center space-y-10 m-3 bg-white rounded-xl  min-w-[300px] ">
        <div className="text-[#141414] text-[18px] font-bold">Login In Progress</div>

        <div className="flex justify-center items-center">
          <button
            onClick={() => window.location.reload()}
            className="flex items-center cursor-pointer gap-2 text-blue-600 hover:underline font-medium "
          >
            Please Wait.... !
          </button>
        </div>
      </div>
    </div>
  );
};

export default AutoLogin;
