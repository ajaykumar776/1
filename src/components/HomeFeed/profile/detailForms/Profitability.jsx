import React, { useState, useEffect } from "react";
import SelectInput from "components/shared/SelectInput";
import { useDispatch, useSelector } from "react-redux";
import { userApi } from "../../../../services/auth_api";
import { useToast } from "components/shared/ToastManager";
import { getMyProfile, setProfileCalled } from "@feature/slice/appSlice";

const Profitability = ({ company_details }) => {

  const {
    loading,
  } = useSelector((state) => state.app);

  const inputClass =
    "w-full h-[38px] bg-[#FAFAFA] border border-[#4B556333] text-[15px] py-1 px-3 focus:outline-none focus:ring-1 focus:ring-[#4B5563] rounded-[5px]";
  const labelClass = "text-[15px] leading-[20px] font-medium text-[#141414]";

  // State to store form data
  const [formData, setFormData] = useState({
    profitabilityBefore: "",
    profitability_currency: "",
    turnover: "",
    currentProfitability: "",
  });
  const showToast = useToast()
  // Update form data when `company_details` prop changes
  useEffect(() => {
    if (company_details && company_details.length > 0) {
      const details = company_details[0];
      setFormData({
        profitabilityBefore: details.profitabilityBefore || "",
        profitability_currency: details.profitability_currency || "",
        turnover: details.turnover || "",
        currentProfitability: details.currentProfitability || "",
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

  // Handle select change
  const handleSelectChange = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value.target.value
    }));
  };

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
      <div className="py-2 bg-[#F1EDE1]  rounded-t-[16px]  flex justify-between items-center px-4">
        <span className="text-[#141414] text-[20px] leading-[40px] font-medium ">
          Profitability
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
            Profitability before your QL journey
          </div>

          <div className="space-y-3 md:col-span-2">
            <label className={labelClass}>
              Enter Profit Percentage (FY 21-22)
              <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              disabled={!isEdit}
              placeholder="Type Here"
              className={inputClass}
              name="profitabilityBefore"
              value={formData.profitabilityBefore}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div className="my-4 md:my-10">
          <div className="text-[16px] leading-[100%] font-medium my-3">
            Last Financial Year (2023-2024) Turnover
            <span className="text-red-600">*</span>
          </div>

          <div className="grid md:grid-cols-3 gap-3 my-4">
            <div className="space-y-3">
              <label className={labelClass}>
                Select Currency <span className="text-red-600">*</span>
              </label>

              <SelectInput
                disabled={!isEdit}
                id="profitability_currency"
                options={[
                  { value: "USD", label: "USD" },
                  { value: "EUR", label: "EUR" },
                  { value: "INR", label: "INR" },
                ]}
                value={formData.profitability_currency}
                onChange={(value) => handleSelectChange("profitability_currency", value)}
                placeholder="Select Currency"
                className="!bg-[#FAFAFA] !py-2 !rounded-[5px]"
              />
            </div>
            <div className="space-y-3 md:col-span-2">
              <label className={labelClass}>
                Enter Amount
                <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                disabled={!isEdit}
                placeholder="Type Here"
                className={inputClass}
                name="turnover"
                value={formData.turnover}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        <div>
          <div className="text-[16px] leading-[100%] font-medium my-3">
            Current Profitability (2024-2025)
          </div>

          <div className="space-y-3 md:col-span-2">
            <label className={labelClass}>
              Enter Current Profitability (%) in the Business
              <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              disabled={!isEdit}
              placeholder="Type Here"
              className={inputClass}
              name="currentProfitability"
              value={formData.currentProfitability}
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

export default Profitability;
