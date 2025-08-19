import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import closeICon from "assets/icons/close.png";
import useModalScrollLock from "hooks/useModalScrollLock";
import { postApi } from "services/post_api";
import { useToast } from "components/shared/ToastManager";
import { addAPost, deleteAPost } from "@feature/slice/postSlice";
import SuccessPostModal from "./SuccessPost";

const imageList = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131",
  },

  {
    id: 3,
    image: "https://images.unsplash.com/photo-1525130413817-d45c1d127c42",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1525130413817-d45c1d127c42",
  },
];

const ChooseTemplate = ({ chooseTemplate, setChooseTemplate, post_id }) => {
  const dispatch = useDispatch();
  useModalScrollLock(chooseTemplate);
  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);

  const [selectimage, setSelectImage] = useState(null);
  const [postText, setPostText] = useState("");
  const [loading, setLoading] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const showToast = useToast();

  const handlePost = async (e) => {
    e.preventDefault();

    if (!selectimage?.id && !postText.trim()) {
      alert("Please select an image or write some text before submitting.");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        title: "This is post to check",
        tags: [],
        content: {
          text: postText,
          image: undefined,
          video: undefined,
          poll: undefined,
          imageId: selectimage?.id,
        },
      };

      let response;
      if (post_id) {
        response = await postApi.updatePostApi(post_id, payload);
        showToast("Post updated successfully:", "success");
        dispatch(addAPost(response.response.post));
      } else {
        response = await postApi.createPostApi(payload);
        showToast("Post created successfully:", "success");
        dispatch(addAPost(response.response.post));
      }

      console.log("Post submitted:", payload);
      // Reset
      setSelectImage(null);
      setPostText("");
    } catch (error) {
      console.error("Error submitting post:", error);
      showToast("Error submitting post", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white md:rounded-lg shadow-lg w-full h-full md:h-auto  md:w-[774px] ">
          <div className="flex justify-between items-center  p-4">
            <div className="flex items-center">
              <div>
                <h1 onClick={() => setChooseTemplate(false)} className="mx-2">
                  {" "}
                  Back
                </h1>
              </div>
              <div className="flex justify-start gap-4 items-center">
                {c_user?.profile_url && (
                  <img
                    src={c_user.profile_url}
                    alt={`${c_user?.fname} ${c_user?.lname}`}
                    className="w-[56px] h-[56px] rounded-full"
                  />
                )}
                <h2 className="text-lg font-bold capitalize">
                  {c_user?.fname} {c_user?.lname}
                </h2>
              </div>
            </div>
            <img
              src={closeICon}
              alt="closeICon"
              className="object-contain cursor-pointer"
              onClick={() => setChooseTemplate(false)}
            />
          </div>

          <div className="bg-[#F5F5F5] py-3">
            <div className="text-left pl-[20px] pb-2">Select a Category:</div>

            <div className="flex gap-7 overflow-x-auto whitespace-nowrap scrollbar-hide mt-2 px-3">
              {imageList.map((item) => (
                <img
                  key={item.id}
                  src={item.image}
                  alt={`Image ${item.id}`}
                  onClick={() => setSelectImage(item)}
                  className={`w-[120px] h-[130px] object-cover rounded-lg flex-shrink-0 cursor-pointer ${
                    selectimage?.id === item.id
                      ? "border-2 border-[#FFD763]"
                      : ""
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="m-4">
            <div
              className="bg-[#F5F5F5] p-4 mt-4 h-[250px] w-full bg-cover bg-center rounded-lg "
              style={{ backgroundImage: `url(${selectimage?.image})` }}
            >
              <textarea
                id="postTextarea"
                style={{resize: 'none'}}
                className="w-full p-1 border-none bg-transparent rounded-md focus:outline-none placeholder-white text-white font-lato font-normal leading-[28.4px]"
                placeholder="What do you want to talk about?"
                rows={8}
                value={postText}
                onChange={(e) => {
                  const value = e?.target?.value;
                  if (value.trim() !== "" || value === "") {
                    setPostText(value);
                  } else {
                    setPostText("");
                  }
                }}
              ></textarea>
            </div>
          </div>

          <div className="flex justify-end p-4">
            <button
              type="submit"
              onClick={handlePost}
              className={`w-[260px] rounded-full px-6 py-4 flex items-center gap-3 justify-center transition-all duration-200 ${
                postText ? "bg-black text-white" : "bg-[#EBEBEB] text-[#7A7A7A]"
              } ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {loading && (
                <span className="inline-block w-5 h-5 border-2 border-gray-300 border-t-gray-800 rounded-full animate-spin"></span>
              )}
              <span className="text-lg font-bold">Post</span>
            </button>
          </div>
        </div>
      </div>

      {/* <ConfirmationModal
        {...{
          show: showConfirmModal,
          onClose: handleCancelClose,
          onConfirm: handleConfirmClose,
        }}
      /> */}

      {successModal && (
        <SuccessPostModal {...{ successModal, setSuccessModal, }} />
      )}
    </div>
  );
};

export default ChooseTemplate;
