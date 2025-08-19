import React, { useState } from "react";
import DropdownSelect from "./DropdownSelect";
import InputField from "./InputField";

const PaymentsMade = ({ onNext, onBack }) => {
  const [formData, setFormData] = useState({
    payments_made: "",
    emiOption: "",
    gstCode: "",
  });

  const [errors, setErrors] = useState({});

  const requiredFields = ["payments_made", "emiOption"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    if (requiredFields.includes(name) || (name === "gstCode" && formData.payments_made === "B2B - On Company's Name")) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: value ? null : "This field is required",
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

    // GST validation only if B2B selected
    if (formData.payments_made === "B2B - On Company's Name" && !formData.gstCode) {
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
      <h2 className="text-left text-[18px] mb-2 font-semibold">
        Payment & Invoice Details
      </h2>
      <div className="h-2 bg-gray-200 rounded-full">
        <div className="w-[80%] h-full bg-green-500 rounded-full"></div>
      </div>

      <form onSubmit={handleSubmit} className="my-3 text-left space-y-6">
        <DropdownSelect
          label="Please specify the type of Invoice required for the payments made."
          id="payments_made"
          name="payments_made"
          value={formData.payments_made}
          onChange={handleChange}
          options={[
            {
              value: "B2C On - Business Owner's Name",
              label: "B2C On - Business Owner's Name",
            },
            {
              value: "B2B - On Company's Name",
              label: "B2B - On Company's Name",
            },
          ]}
          error={errors.payments_made}
          required
        />

        {formData.payments_made === "B2B - On Company's Name" && (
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

        <div className="font-medium">
          <input type="checkbox" checked readOnly /> I agree to the
          <span className="text-blue-500 underline"> Terms of Use and Privacy Policy</span>
        </div>

        <button
          type="submit"
          className="bg-[#141414] text-white px-6 py-2 rounded-lg w-full"
        >
          Save & Next
        </button>
      </form>
    </div>
  );
};

export default PaymentsMade;
