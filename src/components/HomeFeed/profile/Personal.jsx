import React, { useState, useEffect, useRef } from "react";
import editIcon from "../../../assets/icons/editIcon.svg";
import { useDispatch, useSelector } from "react-redux";
import { getMyProfile, setProfileCalled, startLoadingApp, stopLoadingApp, updateProfile, updateUser } from "@feature/slice/appSlice";
import { uploadApi, userApi } from "services/auth_api";

const Personal = () => {
  const dispatch = useDispatch();

  const {
    auth: { user: c_user },
    loading,
  } = useSelector((state) => state.app);

  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    dateofbirth: "",
    email: "",
    phone: "",
    altPhone: "",
  });

  const [errors, setErrors] = useState({});

  // Fetch the profile if `c_user` is null
  useEffect(() => {
    if (!c_user) {
      dispatch(getMyProfile());
    }
  }, [dispatch, c_user]);

  // Update formData whenever `c_user` changes
  useEffect(() => {
    if (c_user) {
      setFormData({
        fname: c_user.fname || "",
        lname: c_user.lname || "",
        dateofbirth: c_user.dateofbirth || "",
        email: c_user.email || "",
        phone: c_user.phone || "",
        altPhone: c_user.altPhone || "",
      });
      setSelectedImage(c_user.profile_url)
    }
  }, [c_user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));

    // Clear error of the field as user types
    if (errors[name]) {
      setErrors((prevErrors) => {
        const newErrors = { ...prevErrors };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const [isEdit, setIsEdit] = useState(false)

  const fileInputRef = useRef(null)
  const [selectedImage, setSelectedImage] = useState("")

  const handleImageUpload = async (event) => {
		const file = event.target.files[0]
    if (file) {
      try {
				const formData = new FormData()
				formData.append("file", file)
				dispatch(startLoadingApp())

				const response = await uploadApi.uploadProfileImage({ files: [file] }, c_user?.fname)
				setSelectedImage(response.response?.urls?.original)
        userApi.updateUserData({ profile_url: response.response?.urls?.original })
        dispatch(updateUser({ profile_url: response.response?.urls?.original }))

				dispatch(stopLoadingApp())
      } catch (error) {
				console.error("Failed to upload image:", error)
				dispatch(stopLoadingApp())
      }
    }
  };

  const triggerFileUpload = () => fileInputRef.current.click();

  // Validation function
  const validate = () => {
    const newErrors = {};

    if (!formData.fname.trim()) {
      newErrors.fname = "First Name is required";
    }
    if (!formData.dateofbirth) {
      newErrors.dateofbirth = "Date of Birth is required";
    }
    // Phone is disabled and comes from server, but if you want to validate anyway:
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required";
    }
    // You can add more validations if you want (e.g. email format, altPhone digits etc.)

    setErrors(newErrors);

    // Return boolean - valid if no errors
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return; // Stop submission if validation fails
    }

    dispatch(updateProfile(formData))
      .unwrap()
      .then(() => {
        dispatch(setProfileCalled(false));
        dispatch(getMyProfile());
      setIsEdit(false)
      });
  };
  


  const inputClass =
    "w-full h-[38px] bg-[#FAFAFA] border text-[15px] py-1 px-3 focus:outline-none focus:ring-1 rounded-[5px]";
  const inputClassError =
    "w-full h-[38px] bg-[#FAFAFA] border border-red-600 text-[15px] py-1 px-3 focus:outline-none focus:ring-1 focus:ring-red-600 rounded-[5px]";

  const labelClass = "text-[15px] leading-[20px] font-medium text-[#141414]";

  return (
    <div className="w-full grid grid-cols-12 gap-4">
      <div className="col-span-12 md:col-span-3 flex flex-col items-center">
        <div className="bg-[#FFD763] relative w-[160px] h-[160px] rounded-full flex justify-center items-center shadow-lg">
          {selectedImage ? (
            <img
              src={selectedImage}
              alt="profile_url"
              className="w-[160px] h-[160px] overflow-hidden object-contain  rounded-full"
            />
          ) : (
            <span className="text-[#141414] font-semibold text-[44px] leading-none">
              {c_user?.fname?.[0]?.toUpperCase()}{" "}
              {c_user?.lname?.[0]?.toUpperCase()}
            </span>
          )}
          {isEdit && (
            <img
              src={editIcon}
              alt="editIcon"
              className="absolute top-3 right-3 cursor-pointer"
              onClick={triggerFileUpload}
            />
          )}
        </div>
        {isEdit && (
          <button
            className="text-[#5278FF] text-[16px] leading-[20px] font-medium mt-4 underline hover:no-underline"
            onClick={triggerFileUpload}
          >
            Update Profile Picture
          </button>
        )}
        <input
          type="file"
          ref={fileInputRef}
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleImageUpload}
        />
      </div>
      <div className="col-span-12 md:col-span-9">
        <div className="bg-[#FCFCFC] rounded-[16px] overflow-hidden">
          <div className="py-2 bg-[#F1EDE1] flex justify-between">
            <span className="text-[#141414] text-[20px] leading-[40px] font-medium ml-5">
              Your Info
            </span>
            {!isEdit && (
              <button onClick={() => setIsEdit(true)} className="bg-[#141414] text-[#FEFEFE] text-[16px] leading-[20px] font-medium py-2 px-4 mr-4 uppercase rounded-lg">
                Edit
              </button>
            )}
          </div>
          <form onSubmit={handleSubmit} className="p-5">
            <div className="space-y-3">
              <label className={labelClass}>
                First Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                disabled={!isEdit}
                placeholder="Type Here"
                className={errors.fname ? inputClassError : inputClass}
                name="fname"
                value={formData.fname}
                onChange={handleInputChange}
              />
              {errors.fname && (
                <p className="text-red-600 text-sm mt-1">{errors.fname}</p>
              )}
            </div>

            <div className="mt-2">
              <label className={labelClass}>Last Name </label>
              <input
                type="text"
                disabled={!isEdit}
                placeholder="Type Here"
                className={inputClass}
                name="lname"
                value={formData.lname}
                onChange={handleInputChange}
              />
            </div>

            <div className="mt-2">
              <label className={labelClass}>
                Date of Birth <span className="text-red-600">*</span>
              </label>
              <input
                type="date"
                disabled={!isEdit}
                className={errors.dateofbirth ? inputClassError : inputClass}
                name="dateofbirth"
                value={formData.dateofbirth}
                onChange={handleInputChange}
              />
              {errors.dateofbirth && (
                <p className="text-red-600 text-sm mt-1">{errors.dateofbirth}</p>
              )}
            </div>

            <div className="mt-2">
              <label className={labelClass}>
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                disabled={true}
                placeholder="Type Here"
                className={errors.phone ? inputClassError : inputClass}
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
              />
              {errors.phone && (
                <p className="text-red-600 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            <div className="mt-2">
              <label className={labelClass}>Alternative Number</label>
              <input
                type="tel"
                disabled={!isEdit}
                placeholder="Type Here"
                className={inputClass}
                name="altPhone"
                value={formData.altPhone}
                onChange={handleInputChange}
              />
            </div>

            <div className="flex justify-end items-center pt-4">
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
      </div>
    </div>
  );
};

export default Personal;
