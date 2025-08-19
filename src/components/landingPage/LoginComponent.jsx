import { useToast } from "components/shared/ToastManager"
import { useEffect, useRef, useState } from "react"
import { useDispatch } from "react-redux"
import LoginModal from "./LoginModal"
import { login } from "@feature/slice/appSlice"

const LoginComponent = ({ isOpen, closeCall }) => {

    const isFirstRender = useRef(true);
    const initialLoad = () => {
      openModal()
    };
    useEffect(() => {
      if (isFirstRender.current) {
        initialLoad();
        isFirstRender.current = false;
      }
    }, []);

	const showToast = useToast()
	const dispatch = useDispatch()

	const [isModalOpen, setIsModalOpen] = useState(false)

	const openModal = () => {
		dispatch(login())
			.unwrap()
			.then((data) => {
				showToast(data, "success")
				setIsModalOpen(true)
			})
			.catch((error) => {
				if(error == 'User not available'){
					error = 'Invalid credentials';
				}
                showToast(error, "error")
				closeCall();
			})
	}
	const closeModal = () => {
        setIsModalOpen(false)
        closeCall()
    }
	return (
		<>
			{isOpen && (
				<>
					<LoginModal
						isOpen={isModalOpen}
						onClose={closeModal}
					/>
				</>
			)}
		</>
	)
}

export default LoginComponent
