import React, { useState } from "react";
import closeIcon from "../../assets/icons/close.png";
import raiseTic from "../../assets/icons/raiseTic.svg";
import DownArrow from "assets/IconComponents/DownArrow";
import SelectInput from "components/shared/SelectInput";
import cx from "classnames";
import { CancelTicketModel, SuccessTicketModel } from "./CancelTIcket";
import useDisableScroll from "components/shared/useDisableScroll";


const likesBg = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/likesBg.png";

const RaiseTicket = ({ raiseTicket, setRaiseTicket }) => {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});
  const [industry, setIndustry] = useState("");

  const [successTicket, setsuccessTicket] = useState(false);
  const [ticketCancel, setTicketCancel] = useState(false);

  useDisableScroll(raiseTicket);

  const handleFileUpload = (e) => {
    const selectedFiles = Array.from(e.target.files);
    const newFiles = selectedFiles.slice(0, 4 - uploadedFiles.length);
    setUploadedFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (index) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const validate = () => {
    const newErrors = {};
    if (!industry) newErrors.feature = "Please select a feature.";
    if (!description.trim()) newErrors.description = "Description is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const industryOptions = [
    { value: "tech", label: "Technology" },
    { value: "finance", label: "Finance" },
    { value: "healthcare", label: "Healthcare" },
    { value: "education", label: "Education" },
    { value: "other", label: "Other" },
  ];

  const handleSubmit = () => {
    if (validate()) {
      // Submit logic here
    }
  };

  const handleIndustryChange = (event) => setIndustry(event.target.value);
  const isFormValid = industry && description.trim();

  if (!raiseTicket) return null;

  return (
    <>
      <div
        className={cx(
          "fixed inset-0 left-0 top-0 bg-black bg-opacity-50 flex justify-center items-center !z-50",
          {
            "!hidden": successTicket || ticketCancel,
          }
        )}
        onClick={() => setRaiseTicket(false)}
      >
        <div
          className="w-full h-full md:h-auto md:max-w-[605px] bg-white relative md:rounded-[18px] overflow-hidden shadow-[8px_8px_20px_0px_rgba(28,28,28,0.05)] md:m-5"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="pt-20 md:hidden flex items-center gap-2 pb-4">
            <div
              onClick={() => setTicketCancel(true)}
              className="md:hidden cursor-pointer"
            >
              <DownArrow className="rotate-90" />
            </div>
            <span className="text-[20px] font-semibold leading-[20px]">
              Raise a Ticket
            </span>
          </div>
          <img
            src={closeIcon}
            alt="close"
            onClick={() => setTicketCancel(true)}
            className="w-5 h-5 hidden md:inline-block absolute right-4 top-4 cursor-pointer"
          />

          <div>
            <img
              src={likesBg}
              alt="likesBg"
              className="object-contain w-full"
            />
            <div className="bg-white w-[100px] h-[100px] shadow-xl relative z-10 flex justify-center items-center rounded-full mx-auto -mt-[65px]">
              <img src={raiseTic} alt="raiseTic" className="object-contain" />
            </div>
          </div>
          <div className="flex flex-col space-y-3 px-5 pb-5">
            <h1 className="text-[20px] font-semibold text-left hidden md:inline-block">
              Raise a Ticket
            </h1>

            <div className="w-full text-left space-y-2">
              <label className="text-[14px] md:text-base font-semibold leading-[135%] ">
                Please select the feature you need help with:{" "}
                <span className="text-red-500">*</span>
              </label>
              <SelectInput
                id="industry2"
                options={industryOptions}
                value={industry}
                onChange={handleIndustryChange}
                required
                placeholder="Function"
              />
              {errors.feature && (
                <p className="text-red-500 text-sm mt-1">{errors.feature}</p>
              )}
            </div>

            <div className="w-full text-left">
              <label className="text-[14px] md:text-base font-semibold leading-[135%]">
                Provide a clear description of your issue{" "}
                <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-md text-[14px] focus:outline-none resize-none placeholder-gray-400"
                placeholder="e.g., what you were doing when the issue occurred, error messages, or anything unusual you noticed."
              />
              {errors.description && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.description}
                </p>
              )}
            </div>

            <div className="w-full text-left">
              <label className="text-[14px] md:text-base font-semibold leading-[135%]">
                Add Screenshots or Videos
              </label>
              <div className="border border-dashed border-gray-300 rounded-md py-6 mt-2 w-full text-center">
                <input
                  type="file"
                  className="hidden"
                  id="fileUpload"
                  multiple
                  onChange={handleFileUpload}
                />
                <label
                  htmlFor="fileUpload"
                  className="text-[14px] md:text-base text-[#8F8F8F] leading-[100%] font-medium cursor-pointer"
                >
                  Click here to{" "}
                  <span className="text-[#5278FF]">upload files</span>
                </label>
              </div>
              <div className="mt-3">
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="bg-[#FFFBEF] flex justify-between px-4 rounded-lg items-center py-2 w-full mb-2"
                  >
                    <span className="text-[14px] text-[#8E6909] leading-[100%]">
                      {file.name}
                    </span>
                    <img
                      src={closeIcon}
                      alt="close"
                      className="w-5 h-5 object-contain cursor-pointer"
                      onClick={() => removeFile(index)}
                    />
                  </div>
                ))}
              </div>
              {uploadedFiles.length >= 4 && (
                <p className="text-red-500 text-sm mt-2">
                  You can only upload up to 4 files.
                </p>
              )}
            </div>
          </div>

          <div className="bg-[#F7F7FB] flex justify-center items-center py-4 w-full">
            <button
              onClick={() => {
                handleSubmit();
                setsuccessTicket(true);
              }}
              disabled={!isFormValid}
              className={`bg-[#141414] max-w-[246px] text-white text-[14px] font-bold w-full py-1 px-10 rounded-full mt-4 ${
                isFormValid ? "" : "opacity-50"
              }`}
            >
              Submit Ticket
            </button>
          </div>
        </div>
      </div>
      <SuccessTicketModel
        {...{ successTicket, setsuccessTicket, setRaiseTicket }}
      />
      <CancelTicketModel
        {...{ ticketCancel, setTicketCancel, setRaiseTicket }}
      />
    </>
  );
};

export default RaiseTicket;
