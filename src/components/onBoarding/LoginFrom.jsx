import React, { useEffect, useState } from "react";
import logoAone from "../../assets/logoAone.svg";
import Modal from "../shared/Model";
import cx from "classnames";
import LoginModal from "../landingPage/LoginModal";
import { useDispatch, useSelector } from "react-redux";
import { login, setInput } from "@feature/slice/appSlice";
import { useToast } from "components/shared/ToastManager";

const LoginForm = ({ isModalVisible, onModalClose }) => {

  const { loginPage } = useSelector((state) => state.app);
  const dispatch = useDispatch();

  const showToast = useToast();

  const [error, setError] = useState("");
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const handleUserInputChange = (e) => {
    const input = e.target.value;
    dispatch(setInput(input));
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    const phoneRegex = /^[0-9]{10}$/;
    if (emailRegex.test(input)) {
      setError("");
    } else if (phoneRegex.test(input)) {
      setError("");
    } else if (input === "") {
      setError("");
    } else {
      setError("Please enter a valid email or phone number");
    }
  };

  const handleSubmit = () => {
    if (loginPage.input && !error) {
      dispatch(login())
        .unwrap()
        .then((data) => {
          showToast(data, "success");
          setIsLoginModalOpen(true);
        })
        .catch((error) => {
          if(error == 'User not available'){
            error = 'Invalid credentials';
          }
          showToast(error, "error");
        });
    }
  };

  return (
    <div>
      <div className={`${isLoginModalOpen ? "hidden" : ""}`}>
        <Modal isOpen={isModalVisible} onClose={onModalClose}>
          <div className="space-y-3 md:space-y-6 w-[310px] sm:w-[400px] p-5 md:p-10">
            <img
              src={logoAone}
              alt="logoAone"
              className="object-contain w-[80px] lg:w-[115px] h-[40px] lg:h-[53px]"
            />
            <h2 className="text-[16px] md:text-[20px] lg:text-[28px] leading-[33px] font-bold text-left">
              Login to QL One app
            </h2>
            <input
              type="text"
              placeholder="Enter your phone number or email"
              className={cx(
                "py-3 px-5 rounded-lg w-full h-[50px] outline-none ring-1 transition duration-300",
                {
                  "ring-red-500 border-red-500 shadow-lg": error,
                  "ring-[#A9AAB3] focus:ring-[#FFC938] focus:shadow-md focus:shadow-[#FFC938]":
                    !error,
                }
              )}
              value={loginPage.input}
              onChange={handleUserInputChange}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSubmit();
                }
              }}
            />

            <p
              className={`text-red-500 text-sm 
				h-4  ${
                error ? "opacity-100" : "opacity-0"
              }`}
            >
              {error}
            </p>

            <button
              className={cx(
                "w-full py-3 px-5 font-bold rounded-[8px] mt-5 text-[#1C1B1D] bg-[#BBBBBB] text-[18px] leading-[21px]",
                {
                  "cursor-not-allowed": !loginPage.input || error,
                  "bg-gradient-to-t from-[#EF9A19] to-[#FFC938]":
                    loginPage.input && !error,
                }
              )}
              disabled={!loginPage.input || error}
              onClick={handleSubmit}
            >
              Get OTP
            </button>
          </div>
        </Modal>
      </div>

      {isLoginModalOpen && (
        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
        />
      )}
    </div>
  );
};

export default LoginForm;
