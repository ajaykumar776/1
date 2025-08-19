import { updatePostkey } from "@feature/slice/postSlice";
import CommonBtn from "components/shared/CommonBtn";
import { useToast } from "components/shared/ToastManager";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { postApi } from "services/post_api";
import cancelNoteImg from "assets/images/cancelNoteImg.svg";

const SaveModal = ({ closeModal, post_id, isSaved }) => {
  const dispatch = useDispatch();
  const showToast = useToast();
  const [loading, setLoading] = useState(false);
  const handleSavePost = async () => {
    try {
      setLoading(true);
      const response = await postApi.toggleSavePostApi(post_id, isSaved);
      dispatch(
        updatePostkey({
          postId: post_id,
          key: "isSaved",
          value: !isSaved,
        })
      );
      console.log(post_id, isSaved);
      closeModal();
      setLoading(false);
    } catch (error) {
      setLoading(false);
      showToast("Something Went Wrong ! Please check your network");
      console.error("Failed to save post:", error);
    }
  };
  return (
    <div className="space-y-4">
      {" "}
      <div className="text-center flex justify-center items-center flex-col p-3 md:p-6">
        <img
          src={cancelNoteImg}
          alt="cancelNoteImg"
          className="w-[80px] h-[80px] rounded-lg mb-4"
        />
        <div className="text-[16px] md:text-[18px] lg:text-[24px] font-bold leading-[135%] mb-4">
          Are you sure you want to {isSaved ? "Unsave" : "Save"} the post?
        </div>
      </div>
      <div className="w-full space-y-4 bg-[#F7F7FB] px-10 py-5">
        <CommonBtn
          onClick={() => {
            handleSavePost();
          }}
          label={isSaved ? "Unsave Post" : "Save Post"}
          loading={loading}
        />
        <CommonBtn onClick={closeModal} label="Cancel" variant="secondary" />
      </div>
    </div>
  );
};

export default SaveModal;
