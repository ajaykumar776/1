import React, { useCallback, useEffect, useState } from "react";
import { useToast } from "components/shared/ToastManager";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const RoleBasedRoute = ({ children, allowRoles = [] }) => {
  const { auth: { user } = {} } = useSelector((state) => state.app);
  const navigate = useNavigate();
  const showToast = useToast();

  const [unauthorized, setUnauthorized] = useState(false);

  const checkAuthorization = useCallback(() => {
    const userRole = user?.program_type?.type;
    const isAllowed = allowRoles.includes(userRole);

    if (!user || !isAllowed) {
      setUnauthorized(true);
    }
  }, [user, allowRoles, navigate, showToast]);

  useEffect(() => {
    checkAuthorization();
  }, [checkAuthorization]);

  if (unauthorized) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
          <h1 className="text-2xl font-semibold mb-4">This page is not accessible for you.</h1>
          <p className="text-gray-600">
            You don't have permission to access this page. Please contact your administrator.
          </p>
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
            onClick={() => navigate("/bazaar")}
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  return children;
};

export default RoleBasedRoute;

