import React, { useState, useEffect } from "react";
import {  useDispatch, useSelector } from "react-redux";
import { userApi } from "../../../../services/auth_api";
import { useToast } from "components/shared/ToastManager";
import { getMyProfile, setProfileCalled } from "@feature/slice/appSlice";

const TeamSize = ({ company_details }) => {
  const inputClass =
    "w-full h-[38px] bg-[#FAFAFA] border border-[#4B556333] text-[15px] py-1 px-3 focus:outline-none focus:ring-1 focus:ring-[#4B5563] rounded-[5px]";
  const labelClass = "text-[15px] leading-[20px] font-medium text-[#141414]";

  const { loading } = useSelector((state) => state.app);

  // State to store form data
  const [formData, setFormData] = useState({
    teamSizeBefore: "",
    currentTeamSize: "",
  });

  // Update form data when `company_details` prop changes
  useEffect(() => {
    if (company_details && company_details.length > 0) {
      const details = company_details[0];
      setFormData({
        teamSizeBefore: details.teamSizeBefore || "",
        currentTeamSize: details.currentTeamSize || "",
      });
    }
  }, [company_details]);

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const showToast = useToast()
  const dispatch = useDispatch();
  // Handle form submission
  const handleSubmit = async(e) => {
    const companyId = company_details[0]._id
    e.preventDefault();
    const response  =  await userApi.updateCompanyDetails({ companyId, formData })
    if(response.status){
      dispatch(setProfileCalled(false))
      dispatch(getMyProfile());
      showToast("Saved Successfully", "success")
      setIsEdit(false)
    }else{
    }
  };
  
  const [isEdit, setIsEdit] = useState(false)



  return (
    <div className="bg-[#FCFCFC] rounded-[16px]">
      <div className="py-2 bg-[#F1EDE1] rounded-t-[16px] flex justify-between items-center px-4">
        <span className="text-[#141414] text-[20px] leading-[40px] font-medium ">
          Team size
        </span>

        {!isEdit && (
          <button onClick={() => setIsEdit(true)} className="bg-[#141414] text-[#FEFEFE] text-[16px] leading-[20px] font-medium py-2 px-4 mr-4 uppercase rounded-lg">
            Edit
          </button>
        )}
      </div>
      <form className="p-4" onSubmit={handleSubmit}>
        <div>
          <div className="text-[16px] leading-[100%] font-medium my-3">
            Team size before your QL journey
          </div>

          <div className="space-y-3 md:col-span-2">
            <label className={labelClass}>
              Enter Team Size (FY 21-22)
              <span className="text-red-600">*</span>
            </label>
            <input
              disabled={!isEdit}
              type="text"
              placeholder="Type Here"
              className={inputClass}
              name="teamSizeBefore"
              value={formData.teamSizeBefore}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div>
          <div className="text-[16px] leading-[100%] font-medium my-3">
            Current Team Size
          </div>

          <div className="space-y-3 md:col-span-2">
            <label className={labelClass}>
              Enter Team Size (FY 24-25)
              <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              disabled={!isEdit}
              placeholder="Type Here"
              className={inputClass}
              name="currentTeamSize"
              value={formData.currentTeamSize}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div className="flex justify-end items-center mt-5">
          {isEdit && (
            <>
              <button
                type="button"
                onClick={() => setIsEdit(false)}
                className="border-[#141414] border text-[14px] sm:text-base leading-[20px] font-medium py-2 px-4 mr-4 uppercase rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#141414] border-[#141414] border text-[#FEFEFE] text-[14px] sm:text-base leading-[20px] font-medium py-2 px-4 mr-4 uppercase rounded-lg"
                disabled={loading}
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </>
          )}
        </div>
      </form>
    </div>
  );
};

export default TeamSize;
