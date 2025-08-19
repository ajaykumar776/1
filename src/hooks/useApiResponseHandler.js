import axios from "axios";
import { useToast } from "components/shared/ToastManager";
import Cookies from "js-cookie";
import { ERROR_CODES } from "utils/constants/errorCodes";
const useApiResponseHandler = () => {
  const showToast = useToast();
  const messageListNotToDisplay = [
    'Chat Not Found', 
    'No Data Found', 
    'Access denied',
    'Order not found.'
  ];

  const forceLogout = (message, redirect = '/') => {
    Cookies.remove('ql_token');
    localStorage.removeItem('user_id');
    window.location.href = `${redirect}?error=${message}`;
  };

  const handleResponse = (responseOrError, isError = false) => {
    // Handle Axios Cancel
    if (axios.isCancel(responseOrError)) {
      console.warn("Request cancelled:", responseOrError.message);
      return;
    }

    const response = isError ? responseOrError?.response : responseOrError;

    if (!response) {
      showToast("Network Error. Please try again.", "error");
      return;
    }

    const { status, data } = response;

    if (status === 200) {
      if (
        data?.code === ERROR_CODES.TOKEN_EXPIRED ||
        data?.code === ERROR_CODES.USER_NOT_FOUND ||
        data?.code === ERROR_CODES.INVALID_USER
      ) {
        forceLogout(data?.message);
        return;
      }

      if (ERROR_CODES.AUTH_ERRORS.includes(data?.code)) {
        forceLogout(data?.message);
        return;
      }

      if (data?.message === "Logged Out successfully") {
        forceLogout(data?.message);
        showToast(data?.message, "success");
        return;
      }

      // Optional: Show toast if message exists and not excluded
      if (data?.status === false && !messageListNotToDisplay.includes(data?.message)) {
        showToast(data?.message, 'error');
      }
    } else {
      showToast(data?.message || "Something went wrong", "error");
    }
  };

  return handleResponse;
};

export default useApiResponseHandler;
