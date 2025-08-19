import DropdownSelect from "components/gap_kyc/DropdownSelect";
import InputField from "components/gap_kyc/InputField";
import React, { useState } from "react";

const PaymentsMadeMba = ({ onNext, onBack }) => {
  const [formData, setFormData] = useState({
    payments_made: "",
    emiOption: "",
    business_partner: "",
    gstCode: "",
  });

  const [errors, setErrors] = useState({});

  const requiredFields = ["payments_made", "emiOption", "business_partner"];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    if (requiredFields.includes(name)) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: value ? null : "This field is required",
      }));
    }

    // Special case for GST
    if (name === "gstCode" && formData.payments_made === "2") {
      setErrors((prevErrors) => ({
        ...prevErrors,
        gstCode: value ? null : "GST number is required for B2B invoices",
      }));
    }
  };

  const validateForm = () => {
    let newErrors = {};

    requiredFields.forEach((field) => {
      if (!formData[field]) {
        newErrors[field] = "This field is required";
      }
    });

    if (formData.payments_made === "2" && !formData.gstCode) {
      newErrors.gstCode = "GST number is required for B2B invoices";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      onNext(formData);
    }
  };

  return (
    <div>
      <h2 className="text-left text-[18px] font-semibold">
        Awesome! We're almost there..
      </h2>
      <h2 className="text-left text-[18px] mb-2 font-semibold">
        Tell us about your invoicing preference
      </h2>

      <div className="h-2 bg-gray-200 rounded-full mb-4">
        <div className="w-[80%] h-full bg-green-500 rounded-full"></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 text-left">
        <DropdownSelect
          label="Please specify the type of Invoice required for the payments made."
          id="payments_made"
          name="payments_made"
          value={formData.payments_made}
          onChange={handleChange}
          options={[
            { value: "1", label: "B2C - On Business Owner's Name" },
            { value: "2", label: "B2B - On Company Name" },
          ]}
          error={errors.payments_made}
          required
        />

        {formData.payments_made === "2" && (
          <InputField
            label="Company GST Number"
            id="gstCode"
            name="gstCode"
            value={formData.gstCode}
            onChange={handleChange}
            error={errors.gstCode}
            required
          />
        )}

        <DropdownSelect
          label="Do you want to proceed with the remaining payment for your GAP journey with the No-cost EMI Option? (Note: Since this is a Personal Loan, you can not avail it on the company name.)"
          id="emiOption"
          name="emiOption"
          value={formData.emiOption}
          onChange={handleChange}
          options={[
            { value: "Yes", label: "Yes" },
            { value: "No", label: "No" },
          ]}
          error={errors.emiOption}
          required
        />

        <DropdownSelect
          label="Do you want to add a business partner, who will be part of the MBA journey along with you?"
          id="business_partner"
          name="business_partner"
          value={formData.business_partner}
          onChange={handleChange}
          options={[
            { value: "Yes", label: "Yes" },
            { value: "No", label: "No" },
          ]}
          error={errors.business_partner}
          required
        />

        <button
          type="submit"
          className="bg-[#141414] text-white px-6 py-2 rounded-lg w-full"
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default PaymentsMadeMba;
