import DropdownSelect from "components/gap_kyc/DropdownSelect";
import InputField from "components/gap_kyc/InputField";
import MultiSelect from "components/shared/MultiSelect";
import React, { useState } from "react";

const BusinessDetailsMba = ({ onNext, onBack, errors, setFormErrors }) => {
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
    businessType: "",
    business_size: "",
  });
  const [selectedValues, setSelectedValues] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    setFormErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value ? null : "This field is required",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const {
      businessStartDate,
      businessOwnershipType,
      targetCustomerCategory,
      businessBelongsTo,
      companyName,
      country,
      companyLocationState,
      companyLocationCity,
      pincode,
      businessAddress,
      lastFinancialYearTurnoverCurrency,
      businessType,
      business_size,
      lastFinancialYearTurnoverAmount,
    } = formData;

    const errors = {};

    if (!businessStartDate) {
      errors.businessStartDate = "This field is required";
    }

    if (!businessOwnershipType) {
      errors.businessOwnershipType = "This field is required";
    }

    if (!targetCustomerCategory) {
      errors.targetCustomerCategory = "This field is required";
    }

    if (!businessBelongsTo) {
      errors.businessBelongsTo = "This field is required";
    }
    if (!business_size) {
      errors.business_size = "This field is required";
    }

    if (!companyName) {
      errors.companyName = "This field is required";
    }

    if (!country) {
      errors.country = "This field is required";
    }
    if (!businessType) {
      errors.businessType = "This field is required";
    }

    if (!companyLocationState) {
      errors.companyLocationState = "This field is required";
    }

    if (!companyLocationCity) {
      errors.companyLocationCity = "This field is required";
    }

    if (!pincode) {
      errors.pincode = "This field is required";
    }

    if (!businessAddress) {
      errors.businessAddress = "This field is required";
    }

    if (!lastFinancialYearTurnoverCurrency) {
      errors.lastFinancialYearTurnoverCurrency = "This field is required";
    }

    if (!lastFinancialYearTurnoverAmount) {
      errors.lastFinancialYearTurnoverAmount = "This field is required";
    }

    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      onNext(formData);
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
        {/* Business Start Date */}
        <InputField
          label="When did you start your business? (DD-MM-YYYY)"
          type="date"
          name="businessStartDate"
          value={formData.businessStartDate}
          onChange={handleChange}
          error={errors.businessStartDate}
        />

        {/* Business Ownership Type */}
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
            { value: "Sole Proprietorship", label: "Sole Proprietorship" },
          ]}
          error={errors.businessOwnershipType}
        />

        {/* Multi-Select Example */}
        <div>
          <h2 className="text-left font-medium">
            Nature of Business <span className="text-red-500"> *</span>
          </h2>
          <MultiSelect
            label="Select Business Services"
            options={[
              { value: "Service1", label: "Service 1" },
              { value: "Service2", label: "Service 2" },
            ]}
            value={selectedValues}
            onChange={setSelectedValues}
          />{" "}
        </div>

        {/* Products & Services */}
        <InputField
          label="Products and Services Your Business Offers (Give a detailed description on how you deliver your product/service to your consumers)"
          name="productsAndServices"
          value={formData.productsAndServices}
          onChange={handleChange}
          error={errors.productsAndServices}
          required
          rows={4}
        />

        {/* Target Customer Category */}
        <DropdownSelect
          label="What is your primary target customer category ?"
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

        {/* Business Generation */}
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
          id="businessType"
          name="businessType"
          value={formData.businessType}
          onChange={handleChange}
          options={[
            { value: "1", label: "Self Made Business" },
            { value: "2", label: "Family Business" },
            { value: "3", label: "Couple Business" },
            { value: "4", label: "PartnerShip Business" },
          ]}
          error={errors.businessType}
          required
        />
        <DropdownSelect
          label="What is your current business size? (Excluding Labour Staff)"
          id="business_size"
          name="business_size"
          value={formData.business_size}
          onChange={handleChange}
          options={[
            { value: "1", label: "Sole (1)" },
            { value: "2", label: "Micro (2-30 Employees)" },
            { value: "3", label: "Small (31-100 Employees)" },
            { value: "4", label: "Meduim (101-500 Employees)" },
            { value: "5", label: "Large (500+ Employees)" },

          ]}
          error={errors.business_size}
          required
        />

        {/* Company Information */}
        <InputField
          label="Company Name"
          name="companyName"
          value={formData.companyName}
          onChange={handleChange}
          error={errors.companyName}
          required
        />

        {/* Country Dropdown */}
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

        {/* Location Fields */}
        <div className="grid grid-cols-3 gap-4">
          <DropdownSelect
            label="Company Location (State) "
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
            label="Company Location (City)"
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

        {/* Business Address */}
        <InputField
          label="Your Business Address"
          name="businessAddress"
          value={formData.businessAddress}
          onChange={handleChange}
          error={errors.businessAddress}
          required
        />
        <InputField
          label="Company Website/Online Presence"
          name="company_website"
          value={formData.company_website}
          onChange={handleChange}
          error={errors.company_website}
        />

        {/* Financial Year Turnover */}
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

export default BusinessDetailsMba;
