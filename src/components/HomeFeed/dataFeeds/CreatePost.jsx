import React, { useEffect, useRef, useState } from "react";
import closeICon from "assets/icons/close.png";
import galleryPost from "assets/icons/galleryPost.svg";
import videoPost from "assets/icons/videoPost.svg";
import tagCross from "assets/icons/tagCross.svg";
import classNames from "classnames";
import ConfirmationModal from "./ConfirmationModal";
import { useDispatch, useSelector } from "react-redux";
import { startLoadingApp, stopLoadingApp } from "@feature/slice/appSlice";
import { uploadApi } from "services/auth_api";
import cx from "classnames";
import { postApi } from "services/post_api";
import SuccessPostModal from "./SuccessPost";
import { addAPost } from "@feature/slice/postSlice";
import useModalScrollLock from "hooks/useModalScrollLock";
import { useToast } from "components/shared/ToastManager";
import closeIcon from "assets/images/HomeFeed/closeIcon.svg";
import { ArrowRight } from "lucide-react";
import SelectInput from "components/shared/SelectInput";
import MultiSelect from "components/shared/MultiSelect";

const chooseTemplate4 = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/HomeFeed/chooseImg_4.svg";
const chooseTemplate3 = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/HomeFeed/chooseImg_3.svg";
const chooseTemplate2 = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/HomeFeed/chooseImg_2.svg";
const chooseTemplate1 = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/HomeFeed/chooseImg_1.svg";


export const imageList = [
  {
    id: 1,
    image: chooseTemplate1,
    text: "text-black",
  },
  {
    id: 2,
    image: chooseTemplate2,
    text: "text-black",
  },
  {
    id: 3,
    image: chooseTemplate3,
    text: "text-white",
  },
  {
    id: 4,
    image: chooseTemplate4,
    text: "text-white",
  },
];

const CreatePost = ({ isOpen, onClose, post_id, tags, storedTag }) => {
  const dispatch = useDispatch();
  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);

  const [selectedTags, setSelectedTags] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const [loadingImages, setLoadingImages] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isVideoUploading, setIsVideoUploading] = useState(false);
  const [chooseTemplate, setChooseTemplate] = useState(false);
  const [postText, setPostText] = useState("");
  const [selectimage, setSelectImage] = useState(null);
  const showToast = useToast();

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedOptions, setSelectedOptions] = useState([]);


  const Community_Admin = (c_user?.bubble_ref_data?.communityAdmin === "Yes" || c_user?.email === 'sivakolundhu@quantumleap.co.in' ) ? true : false;

  const getPostData = async () => {
    if (!post_id) {
      console.warn("post_id is missing, skipping API call");
      return;
    }

    try {
      const response = await postApi.getPostById(post_id);

      if (response) {
        const post = response.response.post;
        if (post.content.imageId) {
          setChooseTemplate(true);
        }
        setPostText(post.content.text);
        setSelectedTags(post.tags || []);
        setSelectedImages(post.content.image);
        setSelectedVideo(post.content.video);
        const selectedImages = imageList.filter(
          (item) => item.id === post.content.imageId
        );

        if(post.community_user){
          setSelectedCategory(post.community_user)
        }
        if(post.community_types){
          setSelectedOptions(post.community_types)
        }
        setSelectImage({
          id: post.content.imageId,
          image: selectedImages?.length > 0 ? selectedImages?.[0]?.image : "", // Assuming the image URL is stored in content.imageUrl
          text:
            selectedImages?.length > 0
              ? selectedImages?.[0]?.text
              : "text-black", // Assuming text color is stored in content.textColor
        });
      }
    } catch (error) {
      console.error(
        "Failed to fetch post data:",
        error?.response?.data || error.message
      );
    }
  };

  useEffect(() => {
    if (post_id) {
      getPostData();
    }
  }, [post_id]);

  const toggleTag = (tag) => {
    const isAlreadySelected = selectedTags?.includes(tag);
    if (isAlreadySelected) {
      const updatedTags = selectedTags?.filter(
        (selectedTag) => selectedTag !== tag
      );
      setSelectedTags(updatedTags);
    } else {
      setSelectedTags([tag]);
    }
  };

  useEffect(() => {
    if (storedTag && isOpen) {
      setSelectedTags([storedTag]);
      setPostText("");
      setSelectedImages([]);
      setSelectedVideo(null);
    }
  }, [storedTag, isOpen]);

  const handleConfirmClose = () => {
    onClose();
    setShowConfirmModal(false);
  };

  const handleCancelClose = () => {
    setShowConfirmModal(false);
  };

  const handleImageUpload = async (event) => {
    const input = event.target;
    const files = Array.from(event.target.files);
    const maxFiles = 4;

    if (files?.length + selectedImages?.length > maxFiles) {
      showToast("You can only upload a maximum of 4 images.", "error");
      input.value = "";
      return;
    }

    try {
      setLoadingImages(true);
      dispatch(startLoadingApp());
      const responses = await Promise.all(
        files.map((file) =>
          uploadApi.uploadProfileImage({ files: [file] }, c_user?.fname)
        )
      );
      const imageUrls = responses
        .map((response) => response.response?.urls?.original)
        .filter((url) => url);

      setSelectedImages((prevImages = []) => {
        const updatedImages = [...prevImages, ...imageUrls];
        return updatedImages.slice(0, maxFiles);
      });
    } catch (error) {
      console.error("Failed to upload images:", error);
    } finally {
      dispatch(stopLoadingApp());
      setLoadingImages(false);
      input.value = "";
    }
  };

  const handleVideoUpload = async (event) => {
    // console.log("handleVideoUpload called");
    const input = event.target;
    const file = event.target.files[0];
    if (!file) return;

    try {
      setIsVideoUploading(true); // 👈 start loading
      dispatch(startLoadingApp());

      const response = await uploadApi.uploadProfileImage(
        { files: [file] },
        c_user?.fname
      );

      const videoUrl = response.response?.urls?.original;
      if (videoUrl) {
        setSelectedVideo(videoUrl);
      }
    } catch (error) {
      console.error("Failed to upload video:", error);
    } finally {
      dispatch(stopLoadingApp());
      setIsVideoUploading(false);
      input.value = "";

    }
  };

  const removeImage = (index) => {
    setSelectedImages((prevImages) => {
      if (index < 0 || index >= prevImages.length) return prevImages;
      const updatedImages = [...prevImages];
      updatedImages.splice(index, 1);
      return updatedImages;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      title: "This is post to check",
      tags: selectedTags?.length > 0 ? selectedTags : [],
      content: {
        text: postText,
        image: selectedImages?.length > 0 ? selectedImages : undefined,
        video: selectedVideo ? selectedVideo : undefined,
        poll: undefined,
        imageId: selectimage?.id ? selectimage?.id : undefined,
      },
    };

    if(Community_Admin){
      if(selectedCategory){
        if(selectedOptions.length === 0){
          alert('Please select atleast one Tag')
          setLoading(false);
          return;
        }
      }
      if(selectedOptions.length > 0){
        if(!selectedCategory){
          alert('Please select Post as:')
          setLoading(false);
          return;
        }
      }

      payload.community_user = selectedCategory;
      payload.community_types = selectedOptions;
    }


    try {
      let response;
      if (post_id) {
        response = await postApi.updatePostApi(post_id, payload);
        showToast("Post updated Successfully", "success");
        // dispatch(deleteAPost(post_id));
        dispatch(addAPost(response.response.post));
      } else {
        response = await postApi.createPostApi(payload);
        showToast("Post created Successfully", "success");
        dispatch(addAPost(response.response.post));
      }

      // Reset form
      setPostText("");
      setSelectedImages([]);
      setSelectedTags([]);
      setSelectedVideo(null);
      setSuccessModal(true);
    } catch (error) {
      console.error("Failed to create/update post:", error);
      showToast("Failed to create/update post", "error");
    } finally {
      setLoading(false);
    }
  };

  useModalScrollLock(isOpen);


   const scrollRef = useRef(null);

  // When selectedTags changes, scroll container to left (scrollLeft = 0)
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
  }, [selectedTags]);

  if (!isOpen) return null;

  return (
    <div className="relative">
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <form
          className={cx(
            "bg-white md:rounded-lg shadow-lg text-[#141414] md:m-4 w-full md:max-w-[774px] h-full md:h-auto md:max-h-[90vh] overflow-y-scroll custom-scrollbar",
            {
              hidden: showConfirmModal || successModal,
            }
          )}
          onClick={(e) => e.stopPropagation()}
          onSubmit={handleSubmit}
        >
          <div className="flex justify-between items-center px-[20px] py-[10px]">
            <div className="flex justify-start gap-4 items-center">
              {chooseTemplate && (
                <div
                  onClick={() => {
                    if (post_id) {
                      setShowConfirmModal(true);
                    }
                    setChooseTemplate(false);
                  }}
                  className=" cursor-pointer rotate-180"
                >
                  <ArrowRight />
                </div>
              )}
              <div className="flex justify-center items-center bg-[#FFD763] w-[40px] md:w-[56px] h-[40px] md:h-[56px] rounded-full">
                {c_user?.profile_url ? (
                  <img
                    src={c_user.profile_url}
                    alt={`${c_user?.fname || ""} ${c_user?.lname || ""}`}
                    loading="lazy"
                    className="w-[40px] md:w-[56px] h-[40px] md:h-[56px] rounded-full object-cover"
                  />
                ) : (
                  <div className="w-[40px] md:w-[56px] h-[40px] md:h-[56px] rounded-full border flex items-center justify-center text-[#141414] font-semibold text-base">
                    {(c_user?.fname?.charAt(0) || "").toUpperCase()}
                    {(c_user?.lname?.charAt(0) || "").toUpperCase()}
                  </div>
                )}
              </div>
              <h2 className="text-lg font-bold capitalize line-clamp-1 text-left">
                {c_user?.fname} {c_user?.lname}
              </h2>
            </div>
            <img
              src={closeICon}
              alt="closeICon"
              className="object-contain cursor-pointer"
              onClick={() => setShowConfirmModal(true)}
              loading="lazy"
            />
          </div>

         { Community_Admin && <div className="border p-2 flex justify-between items-center gap-4">
              <SelectInput
                placeholder="Select Type"
                label="Post as:"
                id="category"
                options={[
                  { label: "Rajiv Talreja", value: "rajiv" },
                  { label: "Karan Hasija", value: "karan" },
                  { label: "QL One", value: "qlone" },
                ]}
                value={selectedCategory}
                className="!h-[47px] !border-gray-300"
                onChange={(e) => setSelectedCategory(e.target.value)}
              />
              <MultiSelect
                label="Select Tags:"
                options={[
                  { label: "BBS", value: "BBS" },
                  { label: "BSW", value: "BSW" },
                  { label: "PACE", value: "PACE" },
                  { label: "GAP", value: "GAP" },
                  { label: "MBA", value: "MBA" },
                  { label: "MBA 2.0", value: "MBA2" },
                  { label: "IC", value: "IC" },
                ]}
                placeholder="Select Type"
                value={selectedOptions}
                onChange={setSelectedOptions}
                visibleItems={2}
              />
          </div>}

          {chooseTemplate ? (
            <div className="bg-[#F5F5F5] py-2 ">
              <div className="text-left pl-[20px] pb-2">Choose a Template:</div>

              <div className="flex gap-7 overflow-x-auto whitespace-nowrap scrollbar-hide mt-2 px-3 ml-3">
                {imageList.map((item) => (
                  <div key={item.id} className="w-[160px] h-[100px] rounded-lg relative flex-shrink-0 pb-2">
                    <img
                      key={item.id + "IMG"}
                      src={item.image}
                      loading="lazy"
                      alt={`Image ${item.id}`}
                      onClick={() => setSelectImage(item)}
                      className={`w-[160px] h-[100px] object-cover rounded-lg flex-shrink-0 cursor-pointer ${
                        selectimage?.id === item.id
                          ? "border-2 border-[#FFD763]"
                          : ""
                      }`}
                    />
                    {selectimage?.id === item.id && (
                      <img
                        src={closeIcon}
                        alt="closeIcon"
                        loading="lazy"
                        className="absolute top-1 right-1 cursor-pointer bg-black rounded-full"
                        onClick={() => setSelectImage(null)}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-[#F5F5F5] py-6">
              <div className="text-left pl-[20px] pb-2">Select a Category:</div>
              <div className="flex gap-3 overflow-x-scroll whitespace-nowrap scrollbar-hide mt-2 px-3">
                {/* {tags?.map((tag) => (
                  <div
                    key={tag}
                    className={classNames(
                      "flex items-center border py-1 px-4 rounded-lg gap-2 cursor-pointer text-[14px] leading-[135%] tracking-[-0.032px]",
                      {
                        "!bg-[#FFE175] !text-black font-semibold !border-[#FFE175]":
                          selectedTags?.includes(tag),
                      }
                    )}
                    onClick={() => toggleTag(tag)}
                  >
                    {tag}
                    {selectedTags?.includes(tag) && (
                      <img
                        src={tagCross}
                        alt="tagCross"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleTag(tag);
                        }}
                        className="object-contain cursor-pointer pr-3"
                      />
                    )}
                  </div>
                ))} */}
                <div ref={scrollRef} className="flex gap-3 overflow-x-scroll whitespace-nowrap scrollbar-hide px-3">
                  {[...tags]
                    .sort((a, b) => {
                      const aSelected = selectedTags?.includes(a);
                      const bSelected = selectedTags?.includes(b);
                      if (aSelected === bSelected) return 0;
                      return aSelected ? -1 : 1;
                    })
                    .map((tag) => (
                      <div
                        key={tag}
                        className={classNames(
                          "flex items-center border py-1 px-4 rounded-lg gap-2 cursor-pointer text-[14px] leading-[135%] tracking-[-0.032px]",
                          {
                            "!bg-[#FFE175] !text-black font-semibold !border-[#FFE175]":
                              selectedTags?.includes(tag),
                          }
                        )}
                        onClick={() => toggleTag(tag)}
                      >
                        {tag}
                        {selectedTags?.includes(tag) && (
                          <img
                            src={tagCross}
                            alt="tagCross"
                            loading="lazy"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleTag(tag);
                            }}
                            className="object-contain cursor-pointer pr-3"
                          />
                        )}
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {chooseTemplate ? (
            <div className="m-4">
              <div
                className={`relative border p-3 mt-4 w-full h-[350px] rounded-lg text-black overflow-hidden`}
                style={{
                  backgroundImage: `url(${selectimage?.image || ""})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              >
                <textarea
                  id="postTextarea"
                  style={{
                    resize: "none",
                    background: "transparent",
                    height: "100%",
                  }}
                  className={`w-full p-1 border-none rounded-md focus:outline-none placeholder-gray-400 font-lato font-normal leading-[28.4px] ${
                    selectimage?.text || "text-black"
                  }`}
                  placeholder="What do you want to talk about?"
                  value={postText}
                  onChange={(e) => {
                    const value = e.target.value;
                    setPostText(
                      value.trim() !== "" || value === "" ? value : ""
                    );
                  }}
                />
              </div>
            </div>
          ) : (
            <div>
              <textarea
                id="postTextarea"
                style={{ resize: "none" }}
                className="w-full p-3 border-none rounded-md focus:outline-none placeholder-gray-400 text-gray-800 font-lato font-normal leading-[28.4px]"
                placeholder="What do you want to talk about?"
                rows={selectedImages?.length > 0 || selectedVideo ? 6 : 8}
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

              <div className="flex justify-center gap-3 mx-3">
                {loadingImages ? (
                  <div className="w-full h-36 flex items-center justify-center border rounded-md">
                    <div className="w-6 h-6 border-2 border-gray-300 border-t-gray-800 rounded-full animate-spin" />
                  </div>
                ) : (
                  selectedImages?.map((image, index) => (
                    <div key={index} className="relative w-full h-[200px]">
                      <img
                        src={image}
                        alt={`Preview ${index + 1}`}
                        loading="lazy"
                        className="w-full h-full object-contain rounded-md border border-gray-400"
                      />
                      <button
                        className="absolute top-1 w-4 h-4 right-1 bg-red-500 hover:bg-black text-white rounded-full flex justify-center items-center text-xs"
                        type="button"
                        onClick={() => removeImage(index)}
                      >
                        &times;
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="my-4 gap-4 place-items-center">
                {isVideoUploading ? (
                  <div className="col-span-4 flex justify-center items-center w-1/2 bg-gray-100 rounded-lg">
                    <div className="text-center text-sm text-gray-500 flex justify-center items-center gap-2 ">
                      <span> Uploading video... </span>
                      {/* Spinner with Tailwind */}
                      <span className="inline-block w-6 h-6 border-2 border-gray-300 border-t-gray-800 rounded-full animate-spin"></span>
                    </div>
                  </div>
                ) : selectedVideo ? (
                  <div className="col-span-4 flex justify-center items-center w-1/2  h-[180px] relative">
                    <video
                      controls
                      className="w-full h-[180px] rounded-md border border-gray-400"
                    >
                      <source src={selectedVideo} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                    <button
                      className="absolute top-1 w-4 h-4 right-1 bg-red-500 hover:bg-black text-white rounded-full flex justify-center items-center text-xs"
                      type="button"
                      onClick={() => setSelectedVideo(null)}
                    >
                      &times;
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          )}

          <div className="px-5 py-2 border-t border-b rounded-b-md border-[#EBEBEB]">
            <div className=" flex justify-between items-center flex-wrap gap-4">
              {!chooseTemplate &&
                !selectedImages?.length > 0 &&
                !selectedVideo &&
                !isVideoUploading &&
                !loadingImages && (
                  <div
                    onClick={() => setChooseTemplate(true)}
                    className="cursor-pointer  text-[14px] md:text-[16px] h-[43px]  font-normal leading-[135%]  border border-[#141414] rounded-full  px-4 flex items-center gap-2"
                  >
                    Choose a template
                  </div>
                )}

              <div />

              <div className="flex justify-end items-center gap-6">
                <div
                  className={cx("flex justify-end items-center gap-6", {
                    " !hidden": chooseTemplate,
                  })}
                >
                  {(!selectedVideo && !isVideoUploading) && (
                    <div className="image-uploader">
                      <input
                        type="file"
                        accept=".png,.jpg,.jpeg,.gif"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file && file.size > 5 * 1024 * 1024) {
                            showToast("File size should be less than 5MB", "error");
                            e.target.value = null;
                            return;
                          }
                          handleImageUpload(e);
                        }}
                        id="fileInput"
                        multiple
                        style={{ display: "none" }}
                        // onChange={handleImageUpload}
                      />
                      <label htmlFor="fileInput">
                        <img
                          src={galleryPost || "path/to/placeholder-image.png"}
                          alt="Select from gallery"
                          className="object-contain cursor-pointer"
                        />
                      </label>
                    </div>
                  )}
                  {!selectedImages?.length > 0 && !loadingImages && (
                    <div className="video-uploader">
                      <input
                        type="file"
                        accept=".mvk,.mp4,.quicktime,.mov"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file && file.size > 50 * 1024 * 1024) {
                            showToast("File size should be less than 50MB", "error");
                            e.target.value = null;
                            return;
                          }
                          handleVideoUpload(e);
                        }}
                        id="videoUpload"
                        className="hidden"
                        // onChange={handleVideoUpload}
                      />
                      <label htmlFor="videoUpload">
                        <img
                          src={videoPost}
                          alt="Upload a video"
                          className="object-contain cursor-pointer"
                        />
                      </label>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={
                    loading ||
                    !(postText || selectedImages?.length > 0 || selectedVideo)
                  }
                  className={`w-[200px] md:w-[260px] rounded-full px-6 py-4 flex items-center gap-3 justify-center transition-all duration-200 ${
                    postText || selectedImages?.length > 0 || selectedVideo
                      ? "bg-black text-white"
                      : "bg-[#EBEBEB] text-[#7A7A7A]"
                  } ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
                >
                  {loading && (
                    <span className="inline-block w-5 h-5 border-2 border-gray-300 border-t-gray-800 rounded-full animate-spin"></span>
                  )}
                  <span className="text-lg font-bold">
                    {post_id ? "Update" : "Post"}
                  </span>
                </button>
              </div>
            </div>
            {!chooseTemplate &&
              !selectedImages?.length > 0 &&
              !selectedVideo && (
                <div className="flex justify-start items-start mt-3 gap-x-2 bg-[#FFFBEF] p-2 rounded-md">
                  <div className="text-sm text-[#7A7A7A] border-[#7A7A7A] font-medium border shrink-0 rounded-full w-6 h-6 flex justify-center items-center ">
                    i
                  </div>

                  <div className="text-sm text-[#7A7A7A] font-medium text-left">
                   Choose a template to enhance your post for a polished look. 
Note: Templates can't be used with video or image attachments.
                  </div>
                </div>
              )}
          </div>
        </form>
      </div>

      <ConfirmationModal
        {...{
          show: showConfirmModal,
          onClose: handleCancelClose,
          onConfirm: handleConfirmClose,
        }}
      />

      {successModal && (
        <SuccessPostModal
          {...{
            successModal,
            setSuccessModal,
            onClose: () => {
              setSuccessModal(false);
              onClose();
            },
          }}
        />
      )}
    </div>
  );
};

export default CreatePost;
