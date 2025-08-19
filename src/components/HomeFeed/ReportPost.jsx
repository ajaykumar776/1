import React, { useState } from "react";
import closeIcon from "../../assets/icons/close.png";
import DownArrow from "assets/IconComponents/DownArrow";
import SelectInput from "components/shared/SelectInput";
import cx from "classnames";
import postReportImg from "assets/icons/postReport.svg";
import { postApi } from "services/post_api";
import { useToast } from "components/shared/ToastManager";


const likesBg = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/likesBg.png";
const ReportPost = ({ closeModal, post_id }) => {
  const [industry, setIndustry] = useState("");
  const [additionalComments, setAdditionalComments] = useState("");
  const showToast = useToast();

  // useDisableScroll(reportPost);

  // if (!reportPost) return null;

  const handleSubmit = async () => {
    try {
      const data = {
        reason:
          additionalComments && additionalComments.trim() !== ""
            ? additionalComments
            : industry,
      };
      const reportedRes = await postApi.reportPost(post_id, data);
      if (reportedRes?.status) {
        showToast("Reported Successfully", "success");
        closeModal(false);
      } else {
        showToast(reportedRes?.message, "error");
      }
      setIndustry("");
      setAdditionalComments("");
    } catch (error) {
      console.error("Error submitting report:", error);
      showToast("Failed to submit report. Please try again.", "error");
    }
  };

  return (
    <>
      <div className="pt-20 md:hidden flex items-center gap-2 pb-4">
        <div
          onClick={() => closeModal()}
          className="md:hidden cursor-pointer"
        >
          <DownArrow className="rotate-90" />
        </div>
        <span className="text-[20px] font-semibold leading-[20px]">
          Report Post
        </span>
      </div>
      <img
        src={closeIcon}
        alt="close"
        onClick={() => closeModal()}
        className="w-5 h-5 hidden md:inline-block absolute right-4 top-4 cursor-pointer"
      />
      <div>
        <img src={likesBg} alt="likesBg" className="object-contain w-full" />
        <div className="bg-white w-[100px] h-[100px] shadow-xl relative z-10 flex justify-center items-center rounded-full mx-auto -mt-[65px]">
          <img src={postReportImg} alt="raiseTic" className="object-contain" />
        </div>
      </div>
      <div className="flex flex-col space-y-3 px-5 pb-5">
        <h1 className=" text-[18px] md:text-[24px] font-semibold text-left hidden md:inline-block">
          Report Post
        </h1>
      </div>

      <div
        className={cx("flex flex-col space-y-3 px-5 pb-20 pt-5 ", {
          "pb-7 ": industry === "Other",
        })}
      >
        <SelectInput
          label="Please select the reason"
          options={[
            { value: "Spam", label: "Spam" },
            {
              value: "Inappropriate Content",
              label: "Inappropriate Content",
            },
            { value: "Harassment", label: "Harassment" },
            { value: "Impersonation", label: "Impersonation" },
            { value: "Other", label: "Other" },
          ]}
          placeholder="Select a reason"
          className="w-full px-5 !py-3"
          selectClassName="w-full"
          required={true}
          onChange={(e) => setIndustry(e.target.value)}
        />

        {industry === "Other" && (
          <div className="text-left">
            <label
              className="
                  text-sm text-left font-medium  "
            >
              Provide a clear description of your issue
            </label>{" "}
            <span className="text-red-500">*</span>
            <textarea
              className="w-full border border-gray-300 rounded-md p-2 mt-2"
              rows="4"
              placeholder="Type your message here..."
              value={additionalComments}
              onChange={(e) => setAdditionalComments(e.target.value)}
            ></textarea>
          </div>
        )}
      </div>

      <div className="bg-[#F7F7FB] flex justify-center items-center py-8 w-full">
        <button
          onClick={handleSubmit}
          disabled={!industry}
          className={cx(
            "bg-[#141414] text-base max-w-[246px] text-white text-[14px] font-bold w-full py-3 px-10 rounded-full mt-4",
            {
              "opacity-50 cursor-not-allowed": !industry,
            }
          )}
        >
          Submit
        </button>
      </div>
    </>
  );
};

export default ReportPost;
