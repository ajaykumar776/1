// components/LogoutRedirect.js
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();
  useEffect(() => {
    document.cookie.split(";").forEach(cookie => {
      const name = cookie.split("=")[0].trim();
      document.cookie = `${name}=; path=/;`;
    });
    localStorage.clear();
    navigate("/", { replace: true });
  }, [navigate]);
  return null;
};

export default Logout;

