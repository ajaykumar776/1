import React, { useEffect, useState } from "react";
import companyIcon from "assets/icons/companydetaill.svg";
import DownArrow from "assets/IconComponents/DownArrow";
import AnnualIcon from "assets/icons/AnnualIcon.svg";
import ProfitabilityICon from "assets/icons/ProfitabilityICon.svg";
import teamSize from "assets/icons/teamSize.svg";
import cx from "classnames";
import CompanyDetails from "./detailForms/CompanyDetails";
import AnnualRevenue from "./detailForms/AnnualRevenue";
import Profitability from "./detailForms/Profitability";
import TeamSize from "./detailForms/TeamSize";
import { useDispatch, useSelector } from "react-redux";
import { getMyProfile } from "@feature/slice/appSlice";

import GreenCheckIcon from "assets/icons/greenCheck.svg"

const Business = () => {

  const dispatch = useDispatch();
  const { auth: { user: c_user } } = useSelector((state) => state.app);
  useEffect(() => {
    if (!c_user) {
      dispatch(getMyProfile());
    }
  }, [dispatch, c_user]);

   const { company_details = []} = c_user || {}
  
   const details = company_details[0]


  const [activeTab, setActiveTab] = useState(0);

  const companyDetails = [
    {
      label: "Company Details",
      icon: companyIcon,
      status : (
        (details?.name && 
          details?.about && 
          details?.establishedMonth && 
          details?.establishedYear && 
          details?.website_link && 
          details?.location && 
          details?.nature_of_business.length > 0 && 
          details?.industry &&
          details?.subindustry.length > 0 
        ) ? true : false
      ),
      content: <CompanyDetails  company_details={company_details }/>,
    },
    {
      label: "Annual revenue ",
      icon: AnnualIcon,
      status : (
        (details?.currency && 
          details?.currentcurrency && 
          details?.annualRevenueBefore &&
          details?.currentAnnualRevenue
        ) ? true : false
      ),
      content: <AnnualRevenue company_details={company_details } />,
    },
    {
      label: "Profitability",
      icon: ProfitabilityICon,
      status: (
        (details?.profitabilityBefore && 
          details?.profitability_currency && 
          details?.turnover && 
          details?.currentProfitability
        ) ? true : false
      ),
      content: <Profitability company_details={company_details } />,
    },
    {
      label: "Team size",
      icon: teamSize,
      status : (
        (details?.teamSizeBefore &&
          details?.currentTeamSize
        ) ? true : false
      ),
      content: <TeamSize company_details={company_details } />,
    },
  ];

  return (
    <div className=" w-full grid md:grid-cols-12 ">
      <div className=" col-span-12 md:col-span-3 flex flex-col justify-start pr-4">
        <div className="bg-white rounded-2xl overflow-hidden">
          {companyDetails.map((item, index) => (
            <div
              key={index}
              onClick={() => setActiveTab(index)}
              className={cx(
                "flex justify-between items-center gap-x-5 px-4 py-2 cursor-pointer bg-white",
                {
                  "!bg-black": activeTab === index,
                }
              )}
            >
              <div className="flex justify-start  items-center gap-x-3">
                <img
                  src={item.icon}
                  alt="companyIcon"
                  className="object-contain full"
                />

                <span
                  className={cx("text-[14px] text-black text-left", {
                    "!text-white": activeTab === index,
                  })}
                >
                  {item.label}
                </span>
              </div>
              <div
                className={cx(
                  "flex justify-center items-center text-[14px] rounded-full",
                  {
                    "border border-white text-white": activeTab === index
                  }
                )}
              >
                {activeTab === index ? (
                  <DownArrow className="text-white -rotate-90 w-5 h-5" />
                ) : (
                  (
                    item.status ? (
                      <img src={GreenCheckIcon} alt="✅" />
                    ) : (
                      <span className="flex justify-center items-center rounded-full p-1 w-5 h-5 bg-gray-200 text-gray-500">!</span>
                    )
                  )

                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className=" col-span-12 md:col-span-9 ">
        {companyDetails[activeTab].content}
      </div>
    </div>
  );
};

export default Business;
