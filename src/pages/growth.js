import React, { lazy, Suspense, useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';

import GrowthPrograms from "../components/growth/GrowthPrograms";
import useOnlineStatus from "../hooks/useOnlineStatus";
import { useToast } from "components/shared/ToastManager";
import { getMaintenanceFeaturesList } from "services/generalApi";
import NoInternet from "components/shared/ NoInternet";
import InfoIcon from "assets/icons/infoCircle.svg";
const GroupProgram = lazy(() => import("../components/growth/GroupProgram"));
const Growth = () => {
  const navigate = useNavigate();
  const isOnline = useOnlineStatus();
  const showToast = useToast();
  const [isGrowthMaintenance, setIsGrowthMaintenance] = useState(false);
  const [maintenance, setMaintenanceData] = useState([]);

  const getMaintenance = async (type = 'maintenance_features') => {
    try {
      const response = await getMaintenanceFeaturesList(type);
      // console.log(response, "response")
      if (response.status) {
        // console.log(response?.response?.configs)
        const maintenanceFeature = response?.response?.configs?.find(feature => feature?.feature_name === 'growth' && feature?.enabled);
        // console.log(maintenanceFeature, "maintenanceFeature")
        if (maintenanceFeature) {
          setIsGrowthMaintenance(true);
          setMaintenanceData(maintenanceFeature);
        }

      } else {
        showToast(response?.response?.message, "error");
      }
    } catch (error) {
      // alert(error)
      showToast(error.message, "error");
      navigate("/login");
    }
  }

  useEffect(() => {
    getMaintenance()
  }, [])
  return (
    <div className="bg-white">
      <div className="max-w-[1220px] mx-auto font-inter min-h-[91.5vh] p-1 md:p-5 relative">
        {!isOnline && <NoInternet />}
        {isOnline && (
          <div className="mt-4">
            <GrowthPrograms />
            <Suspense fallback={<div className="text-center p-4">Loading Group Program...</div>}>
              <GroupProgram />
            </Suspense>
          </div>
        )}
        {isOnline && isGrowthMaintenance && (
          <div className="text-center z-10 absolute top-1 left-0 right-0 h-[44px] w-full bg-[#FFFAEB] p-2 flex items-center justify-center space-x-2">
            <div className="rotate-180">
              <img src={InfoIcon} alt="info-icon" />
            </div>
            <div className="text-sm md:text-base text-gray-800">
              {maintenance?.message || "The Growth Programs are currently under maintenance. Please try again later."}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Growth;
