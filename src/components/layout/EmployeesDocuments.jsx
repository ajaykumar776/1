import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PrivacyPolicy from "./PrivacyPolicy";
import Confidentiality from "./Confidentiality";
import TermsCondition from "./TermsCondition";



const EmployeesDocuments = () => {
  const tabs = [
    { id: "privacy-policy", label: "Privacy Policy", content: 
      <PrivacyPolicy />
    },
    { id: "termconditions", label: "Terms & Conditions", content: 
      <TermsCondition/>
     },
    { id: "confidentiality", label: "Confidentiality Policy", content: <Confidentiality/> },
  ];

  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const activeTab = searchParams.get("tab") || tabs[0].id;

  useEffect(() => {
    searchParams.set("tab", activeTab);
    navigate(`?${searchParams.toString()}`, { replace: true });
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, [activeTab, navigate]);

  return (
    <div className="bg-white">
      <h2 className="text-[20px] font-bold leading-[150%] py-3">Customers Documents</h2>
      <div className=" bg-[#fafafa] p-2">
        <div className="bg-white w-full rounded-lg  flex space-x-10 items-center p-1 justify-center">
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            className={`p-2 ${activeTab === id ? "border-b-2 border-[#F7CB57] text-[#000000] " : "text-[#A4A2A0] border-transparent border-b-2"}`}
            onClick={() => navigate(`?tab=${id}`, { replace: true })}
          >
            {label}
          </button>
        ))}
        </div>
      </div>


      <div className="p-4">{tabs.find(({ id }) => id === activeTab)?.content}</div>
    </div>
  );
};

export default EmployeesDocuments;
