import React, { useState } from "react";
import DownArrow from "../../../assets/IconComponents/DownArrow";
import emojiHappy from "assets/icons/emojiHappy.png";
import video from "assets/icons/video.svg";
import photoIcon from "assets/icons/gallery.png";
import fristPostImg from "assets/images/fristPostImg.svg";
import CreatePost from "./CreatePost";
import { useSelector } from "react-redux";
import GuidelinesModal from "./GuidelinesModal";

const YourPost = () => {
  const {
    auth: { user: cUser },
  } = useSelector((state) => state.app);
  const [isPost, setIsPost] = useState(false);

  const openModal = () => setIsPost(true);
  const closeModal = () => setIsPost(false);

  const [showGuidelines, setShowGuidelines] = useState(false);
  const [storedTag, setStoredTag] = useState(null);

  const tags = [
    "👋 Say Hello",
    "☁️ General Discussion",
    "🥂 Wins",
    "❓ Ask a Question",
    "👏 Appreciation",
    "🤔 Looking for",
    "🙏 Grateful",
  ];
  const handleDirect = (tag) => {
    setStoredTag(tag);
    setShowGuidelines(false);
    setTimeout(() => setIsPost(true), 0);
  };
  // let firstPostImg = cUser?.postCount > 0 ? false : true;
  let firstPostImg =  true;

 
  return (
    <>
      {!firstPostImg ? (
        <div className="bg-[#FFFFFF] border border-[#E0E0E0] rounded-[16px] overflow-hidden">
          <h2
            className=" text-[16px] text-[#fff] leading-[16px] bg-cover bg-no-repeat font-medium py-5 text-left pl-6"
            style={{ backgroundImage: `url(${fristPostImg})` }}
          >
            What's on your mind?
          
          </h2>
          <div className="p-2 md:p-5">
            <div className="flex items-center justify-center gap-x-1 md:gap-x-3 ">
              <div
                onClick={openModal}
                className="rounded-full w-full  cursor-pointer    border h-[40px] border-[#E0E0E0] focus-within:ring-1 focus-within:ring-[#FFD763] focus-within:border-[#FFD763] flex items-center gap-x-3"
              >
                <div className="w-8 h-8 rounded-full ml-1 overflow-hidden shrink-0">
                  {cUser?.profile_url ? (
                    <img
                      src={cUser?.profile_url}
                      alt={`${cUser?.fname} ${cUser?.lname}`}
                      className="w-full h-full"
                    />
                  ) : (
                    <div className="bg-[#FFD763] p-1.5 rounded-full flex justify-center items-center text-[#141414] text-[12px] leading-[19px] font-semibold">
                      {cUser?.fname?.[0]?.toUpperCase()}
                      {cUser?.lname?.[0]?.toUpperCase()}
                    </div>
                  )}
                </div>
                <span className="w-[80%] md:w-full text-[#B8B8B8] font-medium leading-[14px] text-left text-[12px] md:text-[16px]">
                  Start a post on the community...
                </span>
                <div className=" flex   justify-end items-center gap-x-2 mr-3">
                  <img
                    src={photoIcon}
                    alt="photoIcon"
                    className="object-center "
                  />
                  <img src={video} alt="Video" className="object-center" />
                  <img
                    src={emojiHappy}
                    alt="emojiHappy"
                    className="object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#FFFFFF] border border-[#E0E0E0] rounded-[16px] overflow-hidden">
          <h2
            className=" text-[16px] text-[#fff] leading-[16px] bg-cover bg-no-repeat font-medium py-5 text-left pl-6"
            style={{ backgroundImage: `url(${fristPostImg})` }}
          >
            Get started with your first post!{" "}
            {/* <span className="font-semibold capitalize">{cUser?.fname}</span> */}
          </h2>
          <div className="p-2 md:p-5">
            <div className="flex items-center justify-center gap-x-1 md:gap-x-3 pt-2">
              <div
                onClick={openModal}
                className="rounded-full w-full  cursor-pointer    border h-[40px] border-[#E0E0E0] focus-within:ring-1 focus-within:ring-[#FFD763] focus-within:border-[#FFD763] flex items-center gap-x-3"
              >
                <div className="w-8 h-8 rounded-full ml-1 overflow-hidden shrink-0">
                  {cUser?.profile_url ? (
                    <img
                      src={cUser?.profile_url}
                      alt={`${cUser?.fname} ${cUser?.lname}`}
                      className="w-full h-full"
                    />
                  ) : (
                    <div className="bg-[#FFD763] p-1.5 rounded-full flex justify-center items-center text-[#141414] text-[12px] leading-[19px] font-semibold">
                      {cUser?.fname?.[0]?.toUpperCase()}
                      {cUser?.lname?.[0]?.toUpperCase()}
                    </div>
                  )}
                </div>
                <span className="w-[80%] md:w-full text-[#B8B8B8] font-medium leading-[14px] text-left text-[12px] md:text-[16px]">
                  Start a post on the community...
                </span>
                <div className=" flex  md:hidden justify-end items-center gap-x-2">
                  <img
                    src={photoIcon}
                    alt="photoIcon"
                    className="object-center "
                  />
                  <img src={video} alt="Video" className="object-center" />
                  <img
                    src={emojiHappy}
                    alt="emojiHappy"
                    className="object-center"
                  />
                </div>
              </div>
            </div>

            <div className="  border-t hidden md:flex justify-between items-center mt-6 pt-4 pb-2">
              <div className="space-x-4">
                <div
                  className="inline-flex justify-start items-center gap-x-2 cursor-pointer"
                  onClick={openModal}
                >
                  <img
                    src={photoIcon}
                    alt="photoIcon"
                    className="object-center "
                  />
                  <span className="text-[#3D3D3D] text-[14px] leading-[14px] font-normal">
                    Photo
                  </span>
                </div>
                <div
                  className="inline-flex justify-start items-center gap-x-2 cursor-pointer"
                  onClick={openModal}
                >
                  <img src={video} alt="Video" className="object-center" />
                  <span className="text-[#3D3D3D] text-[14px] leading-[14px] font-normal">
                    Video
                  </span>
                </div>
                <div
                  className=" inline-flex justify-start items-center gap-x-2 cursor-pointer"
                  onClick={openModal}
                >
                  <img
                    src={emojiHappy}
                    alt="emojiHappy"
                    className="object-center"
                  />
                  <span className="text-[#3D3D3D] text-[14px] leading-[14px] font-normal">
                    Feeling
                  </span>
                </div>
              </div>
              <div
                onClick={() => setShowGuidelines(true)}
                className="flex items-center text-[#5278FF] text-[14px] leading-[21px] cursor-pointer  underline"
              >
                Read community guidelines
                <span className="transform -rotate-90 mt-1 ">
                  <DownArrow size="w-4 h-4" className="" color="#5278FF" />
                </span>
              </div>
            </div>

            <div 
             onClick={() => setShowGuidelines(true)}
             className="flex md:hidden pt-3 items-center text-[#5278FF] text-[14px] leading-[21px] underline">
              Read community guidelines
              <span className="transform -rotate-90 mt-1 ">
                <DownArrow size="w-4 h-4" className="" color="#5278FF" />
              </span>
            </div>
          </div>
        </div>
      )}

      {isPost && (
        <CreatePost
          isOpen={isPost}
          onClose={closeModal}
          tags={tags}
          storedTag={storedTag}
        />
      )}

      {showGuidelines && (
        <GuidelinesModal
          {...{ showGuidelines, setShowGuidelines, tags, handleDirect }}
        />
      )}
    </>
  );
};

export default YourPost;
