import React, { useState, createContext, useContext } from "react"
import Toast from "./Toast"

// Context for managing toasts
const ToastContext = createContext()

export const useToast = () => useContext(ToastContext)

const ToastProvider = ({ children }) => {
	const [toasts, setToasts] = useState([])

	const showToast = (message, type = "info", duration = 3000) => {
		const id = Date.now() // Unique ID for the toast
		setToasts((prevToasts) => [
			...prevToasts,
			{ id, message, type, duration },
		])

		// Automatically remove toast after duration
		setTimeout(() => {
			setToasts((prevToasts) =>
				prevToasts.filter((toast) => toast.id !== id)
			)
		}, duration)
	}

	return (
		<ToastContext.Provider value={showToast}>
			{children}
			<div>
				{toasts.map((toast) => (
					<Toast
						key={toast.id}
						message={toast.message}
						type={toast.type}
						duration={toast.duration}
						onClose={() =>
							setToasts((prevToasts) =>
								prevToasts.filter((t) => t.id !== toast.id)
							)
						}
					/>
				))}
			</div>
		</ToastContext.Provider>
	)
}

export default ToastProvider
