



import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { startLoadingApp, stopLoadingApp } from "@feature/slice/appSlice";
import { uploadApi } from "services/auth_api";
import { useToast } from "components/shared/ToastManager";
import InputField from "components/gap_kyc/InputField";
import DropdownSelect from "components/gap_kyc/DropdownSelect";

const PersonalDetailsMba = ({ onNext, onBack, errors, setFormErrors }) => {
  const [image, setImage] = useState(null);
  const [loadingImages, setLoadingImages] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    whatsappNumber: "",
    dob: "",
    altPhone: "",
    education: "",
    profilePhoto: "",
    maritalStatus: "",
    familyStatus: "",
  });

  const dispatch = useDispatch();
  const showToast = useToast();

  const requiredFields = [
    "firstName",
    "lastName",
    "email",
    "whatsappNumber",
    "dob",
    "education",
    "maritalStatus",
    "familyStatus",
  ];

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      setLoadingImages(true);
      dispatch(startLoadingApp());

      const response = await uploadApi.uploadProfileImage(
        { files: [file] },
        "Profile_Upload"
      );

      const imageUrl = response?.response?.urls?.original;

      if (imageUrl) {
        setFormData((prevData) => ({
          ...prevData,
          profilePhoto: imageUrl,
        }));
        showToast("Image uploaded successfully!", "success");
      } else {
        showToast("Image upload failed. Please try again.", "error");
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("❌ Image upload error:", error);
      showToast("Something went wrong while uploading the image.", "error");
    } finally {
      dispatch(stopLoadingApp());
      setLoadingImages(false);
    }
  };

  const triggerFileInput = () => {
    document.getElementById("imageUploadInput").click();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    if (requiredFields.includes(name)) {
      setFormErrors((prevErrors) => ({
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
    setFormErrors(newErrors);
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
        Let's begin by getting to know about you..
      </h2>
      <div className="h-2 bg-gray-200 rounded-full">
        <div className="w-[4%] h-full bg-green-500 rounded-full"></div>
      </div>

      <form className="text-left py-5" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="First Name"
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Enter your First Name"
            error={errors.firstName}
            required
          />
          <InputField
            label="Last Name"
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Enter your Last Name"
            error={errors.lastName}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            error={errors.email}
            required
          />
          <InputField
            label="Your WhatsApp Phone Number"
            type="text"
            name="whatsappNumber"
            value={formData.whatsappNumber}
            onChange={handleChange}
            placeholder="Enter your WhatsApp Number"
            error={errors.whatsappNumber}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="Date of Birth"
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            error={errors.dob}
            required
          />
          <InputField
            label="Alternate Phone Number"
            type="text"
            name="altPhone"
            value={formData.altPhone}
            onChange={handleChange}
            placeholder="Enter your alternate phone number"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <DropdownSelect
            label="Your Education"
            id="education"
            name="education"
            value={formData.education}
            onChange={handleChange}
            options={[
              { value: "School", label: "School" },
              { value: "Undergraduate", label: "Undergraduate" },
              { value: "Post Graduation", label: "Post Graduation" },
              { value: "PHD Holder", label: "PHD Holder" },
            ]}
            error={errors.education}
            required
          />
          <div className="mb-4">
            <label className="block font-medium mb-1">
              Professional Profile Photo
            </label>
            <div
              className="w-full p-2 border rounded-md focus:ring-0 outline-none transition border-gray-300 focus:ring-black-500 focus:border-black-500 h-[150px] flex justify-center items-center cursor-pointer"
              onClick={triggerFileInput}
            >
              {image ? (
                <img
                  src={image}
                  alt="Uploaded Preview"
                  className="h-full w-full object-contain"
                />
              ) : (
                <h2 className="font-medium"> Click Here to Upload</h2>
              )}
              <input
                type="file"
                id="imageUploadInput"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <DropdownSelect
            label="Marital Status"
            id="maritalStatus"
            name="maritalStatus"
            value={formData.maritalStatus}
            onChange={handleChange}
            options={[
              { value: "Married", label: "Married" },
              { value: "Unmarried", label: "Unmarried" },
            ]}
            error={errors.maritalStatus}
            required
          />
          <DropdownSelect
            label="Your Family Status"
            id="familyStatus"
            name="familyStatus"
            value={formData.familyStatus}
            onChange={handleChange}
            options={[
              { value: "kids", label: "Kids" },
              { value: "no Kids", label: "No Kids" },
            ]}
            error={errors.familyStatus}
            required
          />
        </div>

        <div className="flex justify-between mt-4">
          <button
            type="submit"
            className="bg-[#141414] text-white px-6 py-2 rounded-lg w-full"
          >
            Save & Next
          </button>
        </div>
      </form>
    </div>
  );
};

export default PersonalDetailsMba;
