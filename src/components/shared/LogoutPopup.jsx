import React from "react";
import { logout } from "@feature/slice/appSlice";
import logoutIcon from "../../assets/icons/logoutIcon.svg";
import { useDispatch } from "react-redux";

const LogoutPopup = ({ closeModal }) => {
  const dispatch = useDispatch();
  return (
    <div>
      {" "}
      <div className="p-4 flex justify-center items-center flex-col space-y-3">
        <img src={logoutIcon} alt="" className="w-[40px] h-[40px]" />
        <h1 className="text-[16px] md:text-[20px] font-semibold">Logout </h1>
        <p className="text-[12px] md:text-[16px]">
          Are you sure you want to log out?
        </p>
        <div className="flex justify-between w-[80%] gap-x-4">
          <button
            onClick={closeModal}
            className="border border-black rounded-full w-full py-2 "
          >
            {" "}
            Cancel{" "}
          </button>
          <button
            onClick={() => {
              dispatch(logout()).then(() => {
                closeModal();
              });
            }}
            className="border border-black bg-black text-white w-full rounded-full py-2 "
          >
            {" "}
            Logout{" "}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutPopup;
