import React, { useState } from "react";
import InputField from "./InputField";
import DropdownSelect from "./DropdownSelect";
import MultiSelect from "components/shared/MultiSelect";
import SelectInput from "components/shared/SelectInput";

const BusinessDetails = ({ onNext, onBack, errors, setFormErrors }) => {
  const [formData, setFormData] = useState({
    businessStartDate: "",
    businessOwnershipType: "",
    targetCustomerCategory: "",
    businessBelongsTo: "",
    companyName: "",
    country: "",
    companyLocationState: "",
    companyLocationCity: "",
    pincode: "",
    businessAddress: "",
    lastFinancialYearTurnoverCurrency: "",
    lastFinancialYearTurnoverAmount: "",
    company_website: "",
    productsAndServices: "",
    describes_business: "",
    business_size:""
  });

  const [selectedValues, setSelectedValues] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    if (value) {
      setFormErrors((prevErrors) => ({
        ...prevErrors,
        [name]: null,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const requiredFields = [
      "businessStartDate",
      "businessOwnershipType",
      "targetCustomerCategory",
      "businessBelongsTo",
      "companyName",
      "country",
      "companyLocationState",
      "companyLocationCity",
      "pincode",
      "businessAddress",
      "lastFinancialYearTurnoverCurrency",
      "lastFinancialYearTurnoverAmount",
      "productsAndServices",
      "describes_business",
      "business_size"
    ];

    let newErrors = {};

    requiredFields.forEach((field) => {
      if (!formData[field]) {
        newErrors[field] = "This field is required";
      }
    });

    if (selectedValues.length === 0) {
      newErrors.natureOfBusiness = "Please select at least one business nature";
    }

    setFormErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const finalData = {
        ...formData,
        natureOfBusiness: selectedValues,
      };
      onNext(finalData);
    }
  };

  return (
    <div>
      <h2 className="text-left text-[18px] mb-2 font-semibold">
        Let's begin by getting to know about your business...
      </h2>
      <div className="h-2 bg-gray-200 rounded-full">
        <div className="w-[60%] h-full bg-green-500 rounded-full"></div>
      </div>

      <form onSubmit={handleSubmit} className="my-3 text-left space-y-7">
        <InputField
          label="When did you start your business? (DD-MM-YYYY)"
          type="date"
          name="businessStartDate"
          value={formData.businessStartDate}
          onChange={handleChange}
          error={errors.businessStartDate}
        />

        <DropdownSelect
          label="Business Ownership Type"
          id="businessOwnershipType"
          name="businessOwnershipType"
          value={formData.businessOwnershipType}
          onChange={handleChange}
          options={[
            { value: "Private Limited", label: "Private Limited Company" },
            { value: "Public Limited", label: "Public Limited Company" },
            { value: "Partnership", label: "Partnership" },
            {
              value: "Limited Laiability Partners",
              label: "Limited Laiability Partners",
            },
            { value: "Sole Proprietorship", label: "Sole Proprietorship" },
            { value: "one Person Company", label: "One Person Company" },
            {
              value: "Non-Profit Organisation",
              label: "Non-Profit Organisation",
            },
          ]}
          error={errors.businessOwnershipType}
        />

        <div>
          <h2 className="text-left font-medium">
            Nature of Business <span className="text-red-500"> *</span>
          </h2>
          <MultiSelect
            label="Select Business Services"
            options={[
              { value: "Manufacturing", label: "Manufacturing" },
              {
                value: "Trading / Distribution",
                label: "Trading / Distribution",
              },
              { value: "Service", label: "Service " },
              { value: "E-commerce", label: "E-commerce" },
              { value: "Retail", label: "Retail" },
            ]}
            value={selectedValues}
            onChange={setSelectedValues}
          />
          {errors.natureOfBusiness && (
            <p className="text-sm text-red-500 mt-1">
              {errors.natureOfBusiness}
            </p>
          )}
        </div>

        <InputField
          label="Products and Services Your Business Offers (Give a detailed description on how you deliver your product/service to your consumers)"
          name="productsAndServices"
          value={formData.productsAndServices}
          onChange={handleChange}
          error={errors.productsAndServices}
          required
          placeholder="Type here"
        />
         <DropdownSelect
          label="Primary Target Customer Category"
          id="targetCustomerCategory"
          name="targetCustomerCategory"
          value={formData.targetCustomerCategory}
          onChange={handleChange}
          options={[
            { value: "B2B", label: "B2B" },
            { value: "B2C", label: "B2C" },
            { value: "Both", label: "Both" },
          ]}
          error={errors.targetCustomerCategory}
          required
        />
        <DropdownSelect
          label="Which Generation Does Your Business Belong To?"
          id="businessBelongsTo"
          name="businessBelongsTo"
          value={formData.businessBelongsTo}
          onChange={handleChange}
          options={[
            { value: "1st Gen", label: "1st Generation Business" },
            { value: "Generational", label: "Generational Business" },
          ]}
          error={errors.businessBelongsTo}
          required
        />
        <DropdownSelect
          label="What best describes your type of business? "
          id="describes_business"
          name="describes_business"
          value={formData.describes_business}
          onChange={handleChange}
          options={[
            { value: "Private Limited", label: "Private Limited Company" },
            { value: "Public Limited", label: "Public Limited Company" },
            { value: "Partnership", label: "Partnership" },
            { value: "Sole Proprietorship", label: "Sole Proprietorship" },
          ]}
          error={errors.describes_business}
        />


         <div>
          

         <DropdownSelect
          label="What is your current business size? (Excluding Labour Staff)"
          id="business_size"
          name="business_size"
          value={formData.business_size}
          onChange={handleChange}
          options={[
            { value: "Sole(1)", label: "Sole(1)" },
            { value: "Micro (2-30 employees)", label: "Micro (2-30 employees)" },
            { value: "Small (30-100 employees)", label: "Small (30-100 employees)" },
            { value: "Medium (100-500 employees)", label: "Medium (100-500 employees)" },
            { value: "Large (500+ employees)", label: "Large (500+ employees)" },

          ]}
          error={errors.business_size}
        />
         </div>
       

        
        
        <InputField
          label="Company Name"
          name="companyName"
          value={formData.companyName}
          onChange={handleChange}
          error={errors.companyName}
          required
          placeholder="Type Here"
        />

        <DropdownSelect
          label="Country"
          id="country"
          name="country"
          value={formData.country}
          onChange={handleChange}
          options={[
            { value: "USA", label: "USA" },
            { value: "India", label: "India" },
            { value: "UK", label: "UK" },
          ]}
          error={errors.country}
          required
        />

        <div className="grid grid-cols-3 gap-4">
          <DropdownSelect
            label="State"
            id="companyLocationState"
            name="companyLocationState"
            value={formData.companyLocationState}
            onChange={handleChange}
            options={[
              { value: "State1", label: "State 1" },
              { value: "State2", label: "State 2" },
            ]}
            error={errors.companyLocationState}
            required
          />
          <DropdownSelect
            label="City"
            id="companyLocationCity"
            name="companyLocationCity"
            value={formData.companyLocationCity}
            onChange={handleChange}
            options={[
              { value: "City1", label: "City 1" },
              { value: "City2", label: "City 2" },
            ]}
            error={errors.companyLocationCity}
            required
          />
          <InputField
            label="Pincode"
            name="pincode"
            value={formData.pincode}
            onChange={handleChange}
            error={errors.pincode}
            required
          />
        </div>

        <InputField
          label="Your Business Address"
          name="businessAddress"
          value={formData.businessAddress}
          onChange={handleChange}
          error={errors.businessAddress}
          required
          placeholder="Type Here"

        />

        <InputField
          label="Company Website/Online Presence"
          name="company_website"
          value={formData.company_website}
          onChange={handleChange}
          error={errors.company_website}
          placeholder="Type Here"

        />

        <div className="grid grid-cols-2 gap-x-2">
          <DropdownSelect
            label="Select Currency"
            id="lastFinancialYearTurnoverCurrency"
            name="lastFinancialYearTurnoverCurrency"
            value={formData.lastFinancialYearTurnoverCurrency}
            onChange={handleChange}
            options={[
              { value: "USD", label: "USD" },
              { value: "INR", label: "INR" },
            ]}
            error={errors.lastFinancialYearTurnoverCurrency}
          />
          <InputField
            label="Enter Amount"
            name="lastFinancialYearTurnoverAmount"
            value={formData.lastFinancialYearTurnoverAmount}
            onChange={handleChange}
            error={errors.lastFinancialYearTurnoverAmount}
          placeholder="Type Amount"

          />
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

export default BusinessDetails;
