import React, { useState, useEffect, useRef } from "react"
import editIcon from "../../assets/icons/editIcon.png"
import logoAone from "../../assets/logoAone.svg"

import Modal from "../shared/Model"
import cx from "classnames"
import { useDispatch, useSelector } from "react-redux"
import { useToast } from "components/shared/ToastManager"
import { login } from "@feature/slice/appSlice"
import { useNavigate } from "react-router-dom"

const LoginModal = ({ isOpen, onClose }) => {
	const [otp, setOtp] = useState("")
	const [error, setError] = useState(false)
	const [timeLeft, setTimeLeft] = useState(120)
	const [isResendEnabled, setIsResendEnabled] = useState(false)
    const navigate = useNavigate()

	const dispatch = useDispatch()
	const showToast = useToast()

	const { loginPage } = useSelector((state) => state.app)

	useEffect(() => {
		if (isOpen) {
			setOtp("")
			setError(false)
			setTimeLeft(120)
			setIsResendEnabled(false)
			otpInputRef.current.focus()
		}
	}, [isOpen])

	useEffect(() => {
		if (timeLeft === 0) {
			setIsResendEnabled(true)
			return
		}
		const timerId = setInterval(() => {
			setTimeLeft((prevTime) => prevTime - 1)
		}, 1000)

		return () => clearInterval(timerId)
	}, [timeLeft])

	const handleOtpChange = (e) => {
		const value = e.target.value

		// Allow only numeric input and limit to 6 digits
		if (/^\d{0,6}$/.test(value)) {
			setOtp(value)
			setError(false)
		} else {
			setError(true)
		}
	}

    const handleOtpSubmit = () => {
        dispatch(login({ verifyOtp: true, otp: otp }))
			.unwrap()
			.then((data) => {
				showToast('Loggedin Successfully', "success")
				setTimeout(() => {
					window.location.href = '/home'
				}, 1000)
			})
			.catch((error) => {
				showToast(error, "error")
			})
    }

	const handleResendOtp = () => {
		dispatch(login({ resendOtp: true }))
			.unwrap()
			.then((data) => {
				showToast(data, "success")
			})
			.catch((error) => {
				console.log("Login failed: ", error)
			})
		setIsResendEnabled(false)
		setTimeLeft(120)
	}

	const isOtpComplete = otp.length === 6
	const minutes = Math.floor(timeLeft / 60)
	const seconds = timeLeft % 60
	const formattedTime = `${minutes < 10 ? `0${minutes}` : minutes}:${seconds < 10 ? `0${seconds}` : seconds}`


	const maskInput = (input) => {
		if (input.length <= 4) {
			return input;
		}

		const atIndex = input.indexOf('@');
		if (atIndex === -1) {
			// Handle phone number
			if (input.length <= 4) {
				return input;
			}
			const firstFour = input.slice(0, 4);
			const stars = '*'.repeat(Math.min(4, input.length - 4));
			return `${firstFour}${stars}`;
		}

		// Handle email address
		// Consider entire email as one string and mask middle portion
		const firstThree = input.slice(0, 4);
		const lastThree = input.slice(-4);
		const stars = '*'.repeat(4);
		
		return `${firstThree}${stars}${lastThree}`;
	};
	const otpInputRef = useRef(null)

	if (!isOpen) return null

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
		>
			<div className="space-y-3  max-w-[450px] md:space-y-6 p-3 md:p-6">
				<img
					src={logoAone}
					alt="logoAone"
					className="object-contain w-[80px]  lg:w-[115px] h-[40px] lg:h-[53px]"
				/>
				<h2 className="text-[16px] md:text-[20px] lg:text-[28px] leading-[33px] font-bold text-left">
					Login to QL One app
				</h2>
				<p className="text-[14px] lg:text-[16px]  leading-[28px] font-normal inline-flex items-start justify-start text-left ">
					An OTP has been sent to
					<span className="text-[#1329ED] text-[16px] md:text-[20px] underline mx-2">
						{/* {loginPage.input.slice(0, 10) + '****' + loginPage.input.slice(-3)} */}
						{maskInput(loginPage.input)}
					</span>
					<img
						src={editIcon}
						alt="editIcon"
						className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px] object-contain cursor-pointer"
						onClick={onClose}
					/>
				</p>
				<div className="space-y-2">
					<label className="block text-left text-[14px] lg:text-[16px]">
						Enter OTP
					</label>
					<input
						ref={otpInputRef}
						type="text"
						value={otp}
						onChange={handleOtpChange}
						maxLength="6"
						className={cx(
							"w-full p-2 flex justify-between items-center rounded-md focus:outline-none text-[24px] md:text-[28px] font-semibold border",
							{
								"border-red-500": error,
							}
						)}
						onInput={(e) => {
							const value = e.target.value.replace(/\D/g, "")
							if (value.length <= 6) {
								setOtp(value)
							}
						}}
						style={{
							letterSpacing: "30px",
							textAlign: "center",
						}}
						onKeyDown={(e) => {
							if (e.key === "Enter") {
								handleOtpSubmit()
							}
						}}
					/>

					<div className="h-3">
					{error && (
						<p className="text-red-500 text-sm mt-1">
							Invalid input. Only numbers are allowed.
						</p>
					)}
					</div>
				</div>
				<button
					className={cx(
						"w-full py-2 md:py-3 px-5 font-semibold rounded-[8px] mt-2 text-black",
						{
							" !bg-gray-300 cursor-not-allowed":
								!isOtpComplete,
							" !bg-gradient-to-t from-[#EF9A19] to-[#FFC938]  border-[1.5px] border-[#FFC938]":
								isOtpComplete,
						}
					)}
					disabled={!isOtpComplete}
					onClick={() => handleOtpSubmit() }
				>
					Login to QL One
				</button>

				<div className="text-[#4254F1] text-[16px] md:text-[20px] leading-[28px] font-bold">
					{!isResendEnabled ? (
						<p>
							Resend OTP in:{" "}
							<span className="font-normal">{formattedTime}</span>
						</p>
					) : (
						<button
							onClick={() => handleResendOtp()}
							className="text-[#4254F1] font-bold underline"
						>
							Resend OTP
						</button>
					)}
				</div>
			</div>
		</Modal>
	)
}

export default LoginModal
