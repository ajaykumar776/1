import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import cx from "classnames";
import ArrowIcon from "../../assets/IconComponents/ArrowIcon";
import onBording from "../../assets/images/onBoarding.png";

import uploadIcon from "../../assets/icons/uploadIcon.svg";
import editIcon from "../../assets/icons/edit.png";
import SelectInput from "../shared/SelectInput";
import MultiSelect from "../shared/MultiSelect";
import SuccessOnboard from "./SuccessOnboard";
import { uploadApi, userApi } from "services/auth_api";
import {
  getMyProfile,
  setProfileCalled,
  startLoadingApp,
  stopLoadingApp,
} from "@feature/slice/appSlice";
import { useToast } from "components/shared/ToastManager";
import SelectInputDynLocation from "components/shared/SelectInputDynLocation";
import { udpateTermsAndCondition } from "services/user_api";

const Boarding = () => {
  const {
    auth: { user: c_user, on_boarding: on_Boarding },
    dependency: { industry_dd: industryArr },
  } = useSelector((state) => state.app);

  const dispatch = useDispatch();

  const company_id = c_user?.company_details[0]._id;
  const currentCompany = c_user?.company_details[0];

  const [formStep, setFormStep] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(on_Boarding);

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [dob, setDob] = useState(c_user?.dateofbirth);
  const [companyname, setCompanyname] = useState(currentCompany?.name || "");
  const [about_company, setAboutCompany] = useState(
    currentCompany?.about || ""
  );
  const [selectedImage, setSelectedImage] = useState(c_user?.profile_url || "");
  const [location, setLocation] = useState(currentCompany?.location || "");
  const [coordinates, setCoordinates] = useState(
    currentCompany?.loc_coord || {}
  );
  const [locationObj, setlocationObj] = useState(
    currentCompany?.location_obj || {}
  );
  const [BusinessType, setBusinessType] = useState(
    currentCompany?.business_type || "B2B"
  );
  const [industry, setIndustry] = useState(currentCompany?.industry || "");
  const [subIndustry, setSubIndustry] = useState(
    currentCompany?.subindustry || []
  );
  const [industryOptions, setIndustryOptions] = useState([]);
  const [subIndustryOptions, setSubIndustryOptions] = useState([]);
  const [isChecked, setIsChecked] = useState(true);
  const fileInputRef = useRef(null);
  const showToast = useToast();
  const options = ["B2B", "B2C", "Both"];

  useEffect(() => {
    const newIndu = industryArr?.map((item) => ({
      value: item.industry,
      label: item.industry,
    }));
    setIndustryOptions(newIndu || []);

    if (industry) {
      const subIndu =
        industryArr
          ?.find((item) => item.industry === industry)
          ?.subindustry?.map((sub_item) => ({
            value: sub_item,
            label: sub_item,
          })) || [];
      setSubIndustryOptions(subIndu);
    }
  }, [industryArr, industry]);

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      try {
        const formData = new FormData();
        formData.append("file", file);
        dispatch(startLoadingApp());
        const response = await uploadApi.uploadProfileImage(
          { files: [file] },
          c_user?.fname
        );
        setSelectedImage(response.response?.urls?.original);
        dispatch(stopLoadingApp());
      } catch (error) {
        console.error("Failed to upload image:", error);
        dispatch(stopLoadingApp());
      }
    }
  };
  const triggerFileUpload = () => fileInputRef.current.click();
  const handleLocationChange = (loc) => {
    setLocation(loc.name);
    setCoordinates({ type: "Point", coordinates: [loc.lng, loc.lat] });
    setlocationObj({
			"country": loc.country,
			"state": loc.state,
			"city": loc.city,
			"pincode": loc.pincode,
			"latitude": loc.lat,
			"longitude": loc.lng
		})
  };

  const handleIndustryChange = (event) => {
    const selectedIndustry = event.target.value;
    setIndustry(selectedIndustry);
    setSubIndustry([]); // 🔥 Reset sub-industry when industry changes

    const subIndu =
      industryArr
        ?.find((item) => item.industry === selectedIndustry)
        ?.subindustry?.map((sub_item) => ({
          value: sub_item,
          label: sub_item,
        })) || [];
    setSubIndustryOptions(subIndu); // 🔥 Load fresh sub-industries for selected industry
  };

  const handleOptionClick = (option) => setBusinessType(option);
  const handleChange = (selectedValues) => setSubIndustry(selectedValues);

  const handleCheckboxChange = (e) => {
    setIsChecked(e.target.checked);
  };

  const handleFirstFormSubmit = async () => {
    if (!about_company || !companyname) {
      showToast("Please complete all required fields.", "error");
      return;
    }
    if (!isChecked) {
      showToast("Terms not Accepted!", "error");
      return;
    }

    dispatch(startLoadingApp());
    await userApi.updateUserData({
      dateofbirth: dob,
      profile_url: selectedImage,
    });
    await userApi.updateCompanyDetails({
      companyId: company_id,
      formData: {
        about: about_company,
        name: companyname,
      },
    });
    dispatch(stopLoadingApp());

    await udpateTermsAndCondition({ terms_agreed: true });

    setFormStep(2);
  };

  const handleSecondFormSubmit = async () => {
    if (!location || !industry || subIndustry.length === 0) {
      showToast("Please complete all required fields.", "error");
      return;
    }
    dispatch(startLoadingApp());
    await userApi.updateCompanyDetails({
      companyId: company_id,
      formData: {
        location,
        loc_coord: coordinates,
        location_obj: locationObj,
        industry,
        business_type: BusinessType,
        subindustry: subIndustry,
      },
    });
    // ------
    dispatch(stopLoadingApp());

    setShowSuccessModal(true); // ✅ open success modal
    setTimeout(() => {
      dispatch(setProfileCalled(false))
      dispatch(getMyProfile());
      setShowSuccessModal(false);
      setIsModalOpen(false);
    }, 3000);

  };

  const labelStyles = "block text-[14px] leading-[21px] font-medium pb-1";
  const inputStyles =
    "border rounded-lg px-3 w-full py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400";

  return (
    <div className="full">
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div
            className={cx(
              "bg-white md:rounded-lg shadow-lg text-[#141414] md:m-4 w-full md:min-w-[774px] h-full  md:max-h-[90vh] md:h-[700px] max-w-[900px] overflow-y-scroll custom-scrollbar",
              {
                 "hidden" : showSuccessModal
              }
            )}
          >
            <div className="grid  md:grid-cols-2 overflow-hidden h-full overflow-y-scroll ">
               <div
                className="flex justify-center items-center bg-center bg-no-repeat bg-cover flex-col min-h-[400px] "
                style={{ backgroundImage: `url(${onBording})` }}
              >
                <div
                  className="bg-[#E6E6E6] rounded-full w-[150px] xl:w-[200px] h-[150px] xl:h-[200px] flex justify-center flex-col items-center cursor-pointer"
                  onClick={triggerFileUpload}
                >
                  {selectedImage ? (
                    <div className="relative inline-block w-full h-full ">
                      <img
                        src={selectedImage}
                        alt="Uploaded"
                        className="object-cover rounded-full w-full h-full"
                      />
                      <h2 className="absolute bottom-6 left-[20%]  whitespace-nowrap text-white text-[12px] md:text-[14px] font-medium flex items-center">
                        <img
                          src={editIcon}
                          alt="Edit Icon"
                          className="w-4 h-4 md:w-5 md:h-5"
                        />
                        Change Photo
                      </h2>
                    </div>
                  ) : (
                    <>
                      <img
                        src={uploadIcon}
                        alt="Upload Icon"
                        className="object-contain"
                      />
                      <h2 className="text-[#7E839A] text-[14px] font-medium">
                        Upload Image
                      </h2>
                    </>
                  )}
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </div>
                <div className="text-white text-[14px] mt-4 text-center">
                  Join our QL One community just like 20,000 MSME Business
                  owners
                </div>
              </div>
               <div className="p-4 flex flex-col justify-between h-full">
                 <div className="space-y-3 mb-2 ">
                  <h2 className="text-[16px] font-bold">
                  Let's work on personalizing the QL One app for you!
                </h2>
                <div className="h-3 bg-gray-200 rounded-full">
                  <div
                    className="h-full bg-green-500 rounded-full"
                    style={{ width: `${formStep * 50}%` }}
                  ></div>
                </div>
                 </div>

                 {formStep === 1 && (
                  <div className=" space-y-5 flex flex-1 flex-col gap-4 justify-between pt-10 text-left ">
                    <div className="flex-col  flex-1 justify-between flex">
                      <div>
                      <label className={labelStyles}>Date of Birth</label>
                      <input
                        type="date"
                        className={inputStyles}
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className={labelStyles}>
                        Company Name <span className="text-[#FF553E]">*</span>
                      </label>
                      <input
                        type="text"
                        className={inputStyles}
                        value={companyname}
                        placeholder="Enter your company name"
                        onChange={(e) => setCompanyname(e.target.value)}
                      />
                      <p className="text-xs text-[#566373] leading-[140%] mt-1   hidden ">
                        💡 Select the industry that best describes your
                        business. In case you don’t find your industry, drop us
                        a request
                      </p>
                    </div>

                    <div>
                      <label className={labelStyles}>
                        About Company <span className="text-[#FF553E]">*</span>
                      </label>
                      <textarea
                        className={`${inputStyles} resize-none `}
                        rows={7}
                        placeholder="Tell us more..."
                        value={about_company}
                        onChange={(e) => setAboutCompany(e.target.value)}

                      ></textarea>
                      <p className="text-xs text-[#566373] leading-[140%] mt-1">
                        💡 Pro Example: Worked in this industry for 7+ years of
                        experience in the gourmet food industry
                      </p>
                    </div>
                    </div>

                    <div>
                      <div className="text-sm flex items-center gap-2 mb-10 ">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border border-gray-400  checked:bg-[#23262C] checked:border-[#23262C] 
               checked:text-white accent-[#23262C] 
               focus:ring-0"
                        onClick={handleCheckboxChange}
                        defaultChecked={isChecked}
                      />
                      <span>
                        {" "}
                        I agree to the{" "}
                        <a
                          href="/customers-documents?tab=termconditions"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cursor-pointer hover:underline text-[#094ED2]"
                        >
                          Terms of  Use and Privacy Policy
                        </a>
                      </span>
                    </div>
                    <div className=" flex justify-end ">
                      <button
                        className="bg-[#141414] text-white  rounded-[12px]  inline-flex justify-center items-center gap-2 py-2 px-4"
                        onClick={handleFirstFormSubmit}
                      >
                        Next <ArrowIcon color="white" />
                      </button>
                    </div>
                    </div>
                  </div>
                )}

                   {formStep === 2 && (
                    <div className=" space-y-3 flex flex-col gap-4 text-left mt-3   flex-1">
                    <div className="flex-col  flex-1  space-y-5 flex">
                      <div>
                      <label className={labelStyles}>
                        Location <span className="text-[#FF553E]">*</span>
                      </label>
                      <SelectInputDynLocation
                        value={location}
                        onChange={handleLocationChange}
                      />
                    </div>

                    <div>
                      <label className={labelStyles}>
                        Business Type <span className="text-[#FF553E]">*</span>
                      </label>
                      <div
                        className={`${inputStyles} flex justify-between !p-1 gap-3`}
                      >
                        {options.map((option) => (
                          <div
                            key={option}
                            className={cx(
                              "text-center py-2 cursor-pointer w-full",
                              {
                                "border border-black rounded-lg bg-[#F5F5F5]": BusinessType === option,
                              }
                            )}
                            onClick={() => handleOptionClick(option)}
                          >
                            {option}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-2">
                      <label className={labelStyles}>
                        Industry <span className="text-[#FF553E]">*</span>
                      </label>
                      <SelectInput
                        options={industryOptions}
                        value={industry}
                        onChange={handleIndustryChange}
                        className="!py-3"
                      />
                      <p className="text-xs text-[#566373] leading-[140%] mt-1">
                        💡 Select the industry that best describes your
                        business. In case you don’t find your industry, drop us
                        a request.
                      </p>
                    </div>

                    <div>
                      <label className={labelStyles}>
                        Sub-Industry <span className="text-[#FF553E]">*</span>
                      </label>
                      <MultiSelect
                        options={subIndustryOptions}
                        value={subIndustry}
                        onChange={handleChange}
                      />
                      <p className="text-xs text-[#566373] leading-[140%] mt-1">
                        💡 Select the sub industry that best describes your
                        business. In case you don’t find your industry, drop us
                        a request.
                      </p>
                    </div>
                    </div>

                    <div className="flex flex-row justify-between items-center gap-3 ">
                      <button
                        className="bg-[#EBEBEB] text-[#8F8F8F] rounded-[12px] w-full md:w-auto py-3 px-5"
                        onClick={() => setFormStep(1)}
                      >
                        Back
                      </button>
                      <button
                        className="bg-[#141414] text-white rounded-[12px] w-full md:w-auto py-3 px-4"
                        onClick={handleSecondFormSubmit}
                      >
                        Submit
                      </button>
                    </div>


                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {showSuccessModal && (
        <SuccessOnboard
          showSuccessModal={showSuccessModal}
          setShowSuccessModal={setShowSuccessModal}
        />
      )}
    </div>
  );
};

export default Boarding;
