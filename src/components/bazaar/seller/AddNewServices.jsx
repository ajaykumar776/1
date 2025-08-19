import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import SelectInput from "components/shared/SelectInput";
import MultiSelect from "components/shared/MultiSelect";
import StepperStatus from "../common/StepperStatus";
import PublishModel from "./PublishModel";

import detailsServicesbg from "assets/images/bazaar/detailsServicesbg.png";
import lightIcon from "assets/icons/LightIcon.svg";
import camera from "assets/images/Camera.svg";
// import blueStar from "assets/icons/blueStars.svg";
import backIcon from "assets/icons/backIcon.svg";
import { startLoadingApp, stopLoadingApp } from "@feature/slice/appSlice";

import cx from "classnames";
import {
  createService,
  updateService,
  getLocations,
  getServiceById,
} from "services/bazaarApi";
import AccountingTax from "../buyer/AccountingTax";
import { useDispatch } from "react-redux";
import { uploadApi } from "services/auth_api";
import { useToast } from "components/shared/ToastManager";

const STEPS = ["Overview", "Description", "Images", "Preview"];

const AddNewServices = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const editData = location?.state?.service;


  const { industry_dd: industryArr } = useSelector(
    (state) => state.app.dependency
  );

  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);

  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    description: "",
    title: "",
    category_type: "product",
    images: [],
    industry: "",
    subindustry: [],
    status: "draft",
    additional_info: "",
    service_stand_out: ["", "", ""],
    // location: "fgd",
  });

  const [locations, setLocations] = useState([]);
  const [industryOptions, setIndustryOptions] = useState([]);
  const [subIndustryOptions, setSubIndustryOptions] = useState([]);
  const [errors, setErrors] = useState({});
  const [isPublish, setIsPublish] = useState(false);
  const [publishActionType, setPublishActionType] = useState("create");

  const isLastStep = activeStep === STEPS.length - 1;
  const showToast = useToast();

  // Fetch Initial Data
  useEffect(() => {
    const loadInitialData = async () => {
      if (editData?._id) {
        const response = await getServiceById(editData?._id);
        if (response) {
          const service = response.response;
          const {
            description,
            title,
            category_type,
            service_type,
            images,
            industry,
            subindustry,
            status,
            additional_info,
            service_stand_out,
            location,
          } = service;

          // 🛠 Ensure service_stand_out has exactly 3 items
          const standOutArr = Array.isArray(service_stand_out)
            ? [...service_stand_out, "", "", ""].slice(0, 3)
            : ["", "", ""];

          setFormData({
            description,
            title,
            category_type: service_type || category_type || "product",
            images: images || [],
            industry,
            subindustry,
            status: status || "draft",
            additional_info: additional_info || "",
            service_stand_out: standOutArr,
            location: location || "",
          });
        }
      }

      const locResponse = await getLocations();
      const locationsData =
        locResponse?.response?.locations?.map((loc) => loc?.location) || [];
      setLocations(locationsData);
    };

    loadInitialData();
  }, [editData]);

  // Industry & Sub-Industry Options
  useEffect(() => {
    const industries =
      industryArr?.map((item) => ({
        label: item?.industry,
        value: item?.industry,
      })) || [];
    setIndustryOptions(industries);

    const selected = industryArr?.find(
      (item) => item.industry === formData.industry
    );
    const subIndustries =
      selected?.subindustry?.map((s) => ({ label: s, value: s })) || [];
    setSubIndustryOptions(subIndustries);
    const existingSubindustries = formData.subindustry || [];
    const availableValues = subIndustries.map((s) => s.value);
    const isValid = existingSubindustries.every((sub) =>
      availableValues.includes(sub)
    );

    if (!isValid && existingSubindustries.length > 0) {
      handleInputChange("subindustry", []);
    }

  }, [formData.industry, industryArr]);


  const handleInputChange = (key, value) => {
    setErrors((prev) => ({ ...prev, [key]: null }));
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleServiceStandOutChange = (index, value) => {
    const updated = [...formData.service_stand_out];
    updated[index] = value;

    setFormData({ ...formData, service_stand_out: updated });
  };
  const validateStep = () => {
    const stepErrors = {};
    if (activeStep === 0) {
      if (!formData?.category_type) stepErrors.category_type = "Required";
      if (!formData?.title) stepErrors.title = "Required";
      if (!formData?.industry) stepErrors.industry = "Required";
      // if (!formData?.subindustry?.length) stepErrors.subindustry = "Required";
    }
    if (activeStep === 1) {
      if (!formData?.description) stepErrors.description = "Required";
      // if (
      //   !formData?.service_stand_out?.some((text) => text?.trim())
      // ) {
      //   stepErrors.service_stand_out = ["At least one point is required"];
      // }
      // if (!formData?.additional_info) stepErrors.additional_info = "Required";
    }


    if (activeStep === 2 && !formData.images?.length) {
      stepErrors.images = "At least one image is required";
    }
    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };
  const handleSubmitServiceForm = async (data, status) => {
    formData.status = status;

    if (editData) {
      const updatedServices = await updateService(editData._id, formData);
      setIsPublish(true);
      setPublishActionType("update"); // 👈 set action type
      return updatedServices;
    } else {
      const createdServices = await createService(formData);
      setIsPublish(true);
      setPublishActionType("create"); // 👈 set action type
      return createdServices;
    }
  };

  const handleNextStep = async () => {
    if (!validateStep()) return;
    const status = "active";
    if (isLastStep) {
      const res = await handleSubmitServiceForm(formData, status);
    }else{
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleSubmitAsDraft = async () => {
    try {
      const res = await handleSubmitServiceForm(formData, "draft");
      if (res.status) {
        showToast("Draft saved successfully.", "success");
         setPublishActionType("draft"); // 👈 set action type
      } else {
        showToast("Error saving draft. Please try again.", "error");
         setPublishActionType("draft"); // 👈 set action type

      }
    } catch (error) {
      console.error("Error saving draft:", error);
      showToast("Error saving draft. Please try again.", "error");
    }
  };

  const handlePreviousStep = () =>
    setActiveStep((prev) => Math.max(prev - 1, 0));

  const isStepValid = (step) => {
    if (step === 0) {
      return (
        formData?.category_type &&
        formData?.title &&
        formData?.industry
        //  && formData?.subindustry?.length
      );
    }

    if (step === 1) {
      return (
        formData?.description
      )
    }

    if (step === 2) {
      return formData?.images?.length > 0;
    }
    if (step === 3) {
      return (
        isStepValid(0) &&
        isStepValid(1) &&
        isStepValid(2) && activeStep === 3
      );
    }
    return true;
  };

  return (
    <div className="relative pb-10 overflow-y-scroll  bg-white">
      <img
        src={detailsServicesbg}
        alt="Background"
        className="absolute -top-10 left-0 w-full h-[150px] md:h-[200px] object-left-top"
      />

      <div className="relative max-w-[976px] mx-auto">
        {console.log(editData, 'EDIT...')}
        <Header
          onBack={() => navigate(-1)}
          title={editData?._id ? "Edit Services" : "Add New Services"}
          activeStep={activeStep}
          onNext={handleNextStep}
          onBackStep={handlePreviousStep}
          handleSubmitAsDraft={handleSubmitAsDraft}
          isEdit={editData?._id ? true : false}
          draftUp={editData?.status}
        />
        <div className="bg-white rounded-2xl shadow-md border mt-4 py-10 px-5">
          <StepperStatus
            steps={STEPS.map((label, index) => {
              let status = "upcoming";
              status = isStepValid(index) ? "completed" : "active"; // active if not valid
              return {
                label,
                status,
              };
            })}
          />
        </div>

        <div
          className={`
          ${activeStep !== 3 ? "bg-white rounded-2xl shadow-md border" : ""}
          mt-4 text-left pb-10 mb-10
        `}
        >
          {activeStep === 0 && (
            <OverviewStep
              formData={formData}
              handleInputChange={handleInputChange}
              errors={errors}
              industryOptions={industryOptions}
              subIndustryOptions={subIndustryOptions}
            />
          )}
          {activeStep === 1 && (
            <DescriptionStep
              formData={formData}
              handleInputChange={handleInputChange}
              errors={errors}
              locations={locations}
              handleServiceStandOutChange={handleServiceStandOutChange}
            />
          )}
          {activeStep === 2 && (
            <ImagesStep
              formData={formData}
              handleInputChange={handleInputChange}
              errors={errors}
            />
          )}

          {activeStep === 3 && (
            <AccountingTax
              data={formData}
              user={c_user}
              coming_from="form-data"
              industry={formData?.industry}
            />
          )}
        </div>
      </div>

      {isPublish && (
        <PublishModel
          isPublish={isPublish}
          setIsPublish={setIsPublish}
          actionType={publishActionType}
        />
      )}
    </div>
  );
};

// Components per Step (keep in separate files or inline here)
const Header = ({
  onBack,
  title,
  activeStep,
  onNext,
  onBackStep,
  handleSubmitAsDraft,
  isEdit,
  draftUp = ''
}) => (
  <div className="flex justify-start md:justify-between flex-col md:flex-row md:items-center my-5 mx-2">
    <div className="flex flex-row md:items-center gap-x-3">
      <img src={backIcon} alt="Back" onClick={onBack} />
      <span className="text-white text-[24px] font-semibold">{title}</span>
    </div>
    <div className="space-x-3 md:mt-0 mt-2 flex items-center justify-end">
      {activeStep > 0 && (
        <>
          <button
            className="bg-white border py-1 px-4 rounded-lg"
            onClick={onBackStep}
          >
            Back
          </button>
        </>
      )}

      {draftUp != 'active' && (
        <>
          { activeStep === STEPS?.length - 1 && (
            <button
              className="bg-black text-white py-1 px-4 rounded-lg"
              onClick={() => handleSubmitAsDraft()}
            >
              Save as draft
            </button>
          )}
        </>
      )}

      <button
        className="bg-black text-white py-1 px-4 rounded-lg"
        onClick={onNext}
      >
        {activeStep === STEPS?.length - 1 ? "Publish" : "Next"}
      </button>
    </div>
  </div>
);

const OverviewStep = ({
  formData,
  handleInputChange,
  errors,
  industryOptions,
  subIndustryOptions,
}) => (
  <div className=" space-y-5">
    <h2 className=" border-b p-5 text-[#14213D] font-bold">Overview</h2>
    {/* Category Type */}
    <div className="p-5 space-y-4">
      <div className="border-b pb-5">
        <div>
          <h1 className="text-sm font-medium">
            {" "}
            1. Product/ Service <span className="text-red-400"> *</span>{" "}
          </h1>
        </div>
        <SelectField
          value={formData?.category_type}
          error={errors?.category_type}
          onChange={(e) => handleInputChange("category_type", e.target.value)}
          options={[
            { value: "product", label: "Product" },
            { value: "service", label: "Service" },
          ]}
        />
      </div>

      <div>
        <h1 className="text-sm font-medium">
          {" "}
          2. Product/ Service Title<span className="text-red-400"> *</span>{" "}
        </h1>
        <div className="flex items-center gap-x-2 mt-2 mb-3">
          <img src={lightIcon} alt="Light Icon" className="w-4 h-4" />
          <p className="text-xs text-gray-500">
            Type a title that describes your service best for buyers to easily
            find your service on the platform
          </p>
        </div>
        <InputField
          value={formData?.title}
          error={errors?.title}
          onChange={(e) => handleInputChange("title", e.target.value)}
          max={20}
          placeholder="Product/ Service Title"
        />
      </div>

      <div>
        <h1 className="text-sm font-medium">
          {" "}
          3. Product/ Service Industry<span className="text-red-400">
            {" "}
            *
          </span>{" "}
        </h1>
        <div className="flex items-center gap-x-2 mt-2 mb-3">
          <img src={lightIcon} alt="Light Icon" className="w-4 h-4" />
          <p className="text-xs text-gray-500">
            Choose an industry for your service that helps buyers to easily find
            your service on the platform
          </p>
        </div>
        <SelectField
          value={formData.industry}
          error={errors.industry}
          onChange={(e) => handleInputChange("industry", e.target.value)}
          options={industryOptions}
          placeholder="Select Industry"
        />
      </div>
      <div>
        <h1 className="text-sm font-medium">
          4. Product/ Service Sub-Industry
        </h1>
        <div className="flex items-center gap-x-2 mt-2 mb-3">
          <img src={lightIcon} alt="Light Icon" className="w-4 h-4" />
          <p className="text-xs text-gray-500">
            Choose an industry for your service that helps buyers to easily find
            your service on the platform
          </p>
        </div>
        <MultiSelect
          label="Sub-Industry"
          required
          value={formData?.subindustry}
          error={errors?.subindustry}
          onChange={(val) => handleInputChange("subindustry", val)}
          options={subIndustryOptions}
        />
      </div>
    </div>
  </div>
);

const DescriptionStep = ({
  formData,
  handleInputChange,
  errors,
  handleServiceStandOutChange,
}) => (
  <div className=" space-y-5">
    <h2 className=" border-b p-5 text-[#14213D] font-bold">Description</h2>
    <div className="p-5 space-y-4">
      <div>
        <h1 className="text-sm font-medium">1. Description of the service</h1>
        <div className="flex items-center gap-x-2 mt-2 mb-3">
          <img src={lightIcon} alt="Light Icon" className="w-4 h-4" />
          <p className="text-xs text-gray-500">
            Type a one line description that best describes your service for
            buyers to easily understand your service and close a deal
          </p>
        </div>
        <textarea
          value={formData?.description}
          error={errors?.description}
          onChange={(e) => handleInputChange("description", e.target.value)}
           rows={10}
          className={cx(
                     "w-full p-2 border rounded-lg focus:ring-0 outline-none transition",
                     {
                       "border-gray-300 focus:ring-black-500 focus:border-black-500":
                         !errors?.description,
                       "border-red-500 focus:ring-red-500 focus:border-red-300": errors?.description,
                     }
                   )}
          placeholder="Type a one line description about your service"
        />
        <span className="text-red-400">{errors?.description}</span>
      </div>

      {/* <div>
        <h1 className="text-sm font-medium">
          2. How does your service stand out
        </h1>
        <div className="flex items-center gap-x-2 mt-2 mb-3">
          <img src={lightIcon} alt="Light Icon" className="w-4 h-4" />
          <p className="text-xs text-gray-500">
            Type out unique features and benefits of your service or product to
            help buyers understand your service or product better
          </p>
        </div>
        {formData.service_stand_out.map((value, index) => (
          <InputField
            key={index}
            value={value}
            error={errors?.service_stand_out?.[index]}
            onChange={(e) => handleServiceStandOutChange(index, e.target.value)}
            placeholder="Type Here"
          />
        ))}
      </div>

      <div>
        <h1 className="text-sm font-medium">
          3. Additional information about your service
        </h1>
        <div className="flex items-center gap-x-2 mt-2 mb-3">
          <img src={lightIcon} alt="Light Icon" className="w-4 h-4" />
          <p className="text-xs text-gray-500">
            You can add more information about your service here
          </p>
        </div>
        <InputField
          value={formData?.additional_info}
          error={errors?.additional_info}
          onChange={(e) => handleInputChange("additional_info", e.target.value)}
          placeholder="Type here"
        />
      </div> */}


    </div>
  </div>
);

const MAX_IMAGES = 3;

const ImagesStep = ({ formData, handleInputChange, errors }) => {
  const dispatch = useDispatch();
  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);

  const [uploading, setUploading] = useState(false);

  const handleSingleImageUpload = async (event, index) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      dispatch(startLoadingApp());

      const response = await uploadApi.uploadProfileImage(
        { files: [file] },
        c_user?.fname
      );

      const url = response?.response?.urls?.original;
      if (!url) throw new Error("Image upload failed");

      const updatedImages = [...(formData.images || [])];
      updatedImages[index] = url;

      handleInputChange("images", updatedImages.slice(0, MAX_IMAGES));
    } catch (error) {
      console.error("Failed to upload image:", error);
    } finally {
      dispatch(stopLoadingApp());
      setUploading(false);
    }
  };

  return (
    <div className="p-5">
      <label className="font-medium mb-2 block">Upload Service Images</label>

      <div className="grid md:grid-cols-3 gap-4 py-10">
        {[...Array(MAX_IMAGES)].map((_, i) => (
          <div
            key={i}
            className="relative h-[172px] border-dashed border-2 rounded-lg flex justify-center items-center"
          >
            {formData.images?.[i] ? (
              <img
                src={formData?.images[i]}
                className="w-full h-full object-cover rounded-lg"
                alt={`img-${i}`}
              />
            ) : (
              <div className="text-center">
                <img src={camera} className="mx-auto" alt="camera" />
                <p>+ Add Image *</p>
              </div>
            )}
            <input
              type="file"
              className="absolute inset-0 opacity-0 cursor-pointer"
              accept="image/*"
              onChange={(e) => handleSingleImageUpload(e, i)}
              disabled={uploading}
            />
          </div>
        ))}
      </div>

      {errors.images && (
        <p className="text-red-500 text-xs mt-1">{errors.images}</p>
      )}

      {/* <div className="bg-[#F2F6FF] mt-2 rounded-lg py-2 text-center cursor-pointer">
        <img src={blueStar} alt="blueStar" className="inline-block" />
      </div> */}
    </div>
  );
};

// Reusable Components
const SelectField = ({
  label,
  value,
  onChange,
  options,
  error,
  required,
  placeholder = "",
}) => (
  <div>
    <label className="block text-sm font-medium mb-1">
      {label} {required && <span className="text-red-600">*</span>}
    </label>
    <SelectInput
      value={value}
      onChange={onChange}
      options={options}
      error={error}
      placeholder={placeholder}
    />
  </div>
);

const InputField = ({
  label,
  value,
  onChange,
  error,
  max,
  required,
  placeholder = "",
}) => (
  <div>
    <label className="block text-sm font-medium mb-1">
      {label} {required && <span className="text-red-600">*</span>}
    </label>
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={onChange}
        maxLength={max}
        className={cx("w-full p-2 border text-sm rounded-lg", {
          "border-red-500": error,
        })}
        placeholder={placeholder}
      />
      {typeof max === "number" && (
        <span className="absolute top-1/2 right-2 transform -translate-y-1/2 text-xs text-gray-400">
          {value?.length}/{max}
        </span>
      )}
    </div>
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

export default AddNewServices;
