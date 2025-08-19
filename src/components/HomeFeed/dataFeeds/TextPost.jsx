import React, { useState, useRef } from "react";
import PostSlider from "./PostSlider";
import VideoPost from "./VideoPost";
import CommentItem from "./CommentItem";
import TimeAgo from "components/shared/TimeAgo";
import LikesModal from "./Likes";
import DotsMenu from "./DotsMenu";
import { useNavigate } from "react-router-dom";
import { postApi } from "services/post_api";
import { useDispatch } from "react-redux";
import { updatePostkey } from "@feature/slice/postSlice";
import { useSelector } from "react-redux";
import cx from "classnames";

const chooseTemplate4 = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/HomeFeed/chooseImg_4.svg";
const chooseTemplate3 = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/HomeFeed/chooseImg_3.svg";
const chooseTemplate2 = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/HomeFeed/chooseImg_2.svg";
const chooseTemplate1 = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/HomeFeed/chooseImg_1.svg";
const tickMark = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/icons/tickIcon.svg";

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
const TextPost = ({ postData, viewProfile = true }) => {
  const [expanded, setExpanded] = useState(false);
  const [openLikesModal, setOpenLikesModal] = useState(false);
  const navigate = useNavigate();
  const contentLimit = postData?.content?.imageId ?  1200 : 500;
  const postRef = useRef(null);

  const { auth } = useSelector((state) => state.app);
  const userId = auth?.user?._id;

  const Community_Admin = (auth?.user?.bubble_ref_data?.communityAdmin == "Yes" || auth?.user?.email == 'sivakolundhu@quantumleap.co.in' ) ? true : false;

  const toggleExpanded = () => {
    const wasExpanded = expanded;
    setExpanded(!expanded);

    // Scroll into view if collapsing
    if (wasExpanded && postRef.current) {
      // Small timeout to wait for the UI to collapse
      setTimeout(() => {
        postRef.current.scrollIntoView({ behavior: "smooth", block: "start"  });
      }, 100);
    }
  };

  const dispatch = useDispatch();
  const handleOptionClick = async (option) => {
    const vresp = await postApi.callVoteAPollOption(option);
    if (vresp.status) {
      let post_id = vresp.response.post._id;
      dispatch(
        updatePostkey({
          postId: post_id,
          key: "content",
          value: vresp.response.post.content,
        })
      );
    }
  };

  const imageId = postData?.content?.imageId;

  // Find the image object by id
  const matchedImage = imageList?.find((item) => item.id === imageId);

  // Extract image URL if found
  const backgroundImageUrl = matchedImage?.image || "";
  const textColorClass = matchedImage?.text || "text-[#141414]";

  return (
    <div
      key={postData?._id + "-tP"}
      ref={postRef}
      className="bg-[#FFFFFF] border border-[#E0E0E0] rounded-[16px]  p-4 font-inter w-full max-w-[672px] mx-auto"
    >
      <div
        className="forTech text-sm text-[#9CA3AF]"
        style={{ display: "none" }}
      >
        {"user_type: " + postData?.author?.program_type?.type} {" | "}
        {"post_type: " + postData?.program_type?.type}
      </div>
      {/* Top Section */}
      <div className="flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <div
            className="w-[24px] md:w-[40px] h-[24px] relative md:h-[40px] border text-[12px] uppercase rounded-full flex shrink-0 justify-center items-center text-black bg-[#FFC938] cursor-pointer"
            onClick={() =>
              userId === postData?.author?._id
                ? navigate("/profile")
                : navigate(`/connext-profile/${postData?.author?._id}`)
            }
          >
            {postData?.author?.profile_url ? (
              <div className="w-full h-full flex justify-center items-center">
                <img
                  className="object-cover rounded-full w-full h-full"
                  src={postData?.author?.profile_url}
                  alt={postData?.author?.fname}
                />
              </div>
            ) : (
              <span className="uppercase text-sm font-medium">{postData?.author?.fname?.[0]}{postData?.author?.lname?.[0]}</span>
            )}

          {postData.connection_status === 2 &&
            <img src={tickMark} alt="tickMark" className=" object-contain absolute -bottom-1 right-0"/>
          }
          </div>

          <div className="text-left">
            <div className="flex items-center gap-3">
              <div
                className="text-[#141414] relative text-[12px] md:text-[14px] font-semibold cursor-pointer hover:underline break-all line-clamp-1"
                onClick={() => {
                  if (viewProfile) {
                    navigate(`/connext-profile/${postData?.author?._id}`);
                  }
                }}
              >
                {postData?.author?.fname} {postData?.author?.lname}
              </div>
              <div className="text-[10px] md:text-[12px] font-normal text-gray-500 shrink-0">
                <TimeAgo timeStamp={postData?.createdAt} />
              </div>
            </div>

            <div className="text-[#666666] text-sm break-all line-clamp-1 ">
              {postData?.author?.industry}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-x-2 shrink-0">
          {viewProfile && (
            <div
              className="text-[#5278FF] font-semibold text-[12px] md:text-[16px] hover:bg-[#5278FF]/20 py-2 px-4 rounded-full   underline md:no-underline cursor-pointer"
              onClick={() =>
                navigate(`/connext-profile/${postData?.author?._id}`)
              }
            >
              View Profile
            </div>
          )}

          {postData?.community_user ? (
            (postData?.author?._id === userId || Community_Admin) && (
              <DotsMenu
                author_id={postData?.author?._id}
                post_id={postData?._id}
                isSaved={postData?.isSaved}
                connection_status={postData?.connection_status}
                connection_id={postData?.connection_id}
                community_post={true}
              />
            )
          ) : (
            <DotsMenu
              author_id={postData?.author?._id}
              post_id={postData?._id}
              isSaved={postData?.isSaved}
              connection_status={postData?.connection_status}
              connection_id={postData?.connection_id}
              community_post={false}
            />
          )}
        </div>
      </div>

      {/* Poll Content */}
      {postData?.content?.poll?.question && (
        <div>
          <div className="text-[14px] leading-[24px] font-normal text-[#141414] py-2 text-left">
            {postData?.content?.poll?.question}
          </div>

          <div className="space-y-1">
            {postData?.content?.poll?.options.map((option, index) => {
              const totalVotes = postData?.content?.poll?.options.reduce(
                (acc, curr) => acc + curr.votes.length,
                0
              );
              const percentage = (option.votes.length / totalVotes) * 100;
              return (
                <div
                  key={index}
                  className="relative text-[14px] leading-[24px] overflow-hidden font-normal text-[#141414] text-left border border-[#E0E0E0] rounded-[8px] flex justify-between items-center cursor-pointer"
                  onClick={() => handleOptionClick(option._id)}
                >
                  <span className="py-2 px-4 z-10">{option.text}</span>
                  {!isNaN(percentage) && (
                    <div
                      className="absolute h-full w-[100%] z-0"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: postData?.content?.poll?.options
                          .find((opt) => opt._id === option._id)
                          ?.votes.find((vote) => vote._id === userId)
                          ? "#ffd6646b"
                          : "#e0e0e090",
                      }}
                    ></div>
                  )}
                  {!isNaN(percentage) ? (
                    <div className="px-4">{`${percentage.toFixed(0)}%`}</div>
                  ) : (
                    <div className="px-4">{`0%`}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Post Content */}
      <div
        className={`
          text-left text-[#141414]  py-2
           ${imageId ? "mt-2" : "mt-0"} 
       ${imageId ? textColorClass : "text-[#141414]"}
  `}
      >
        <div
          className={cx(" text-left  ", {
            " !min-h-[460px]   mt-2 -mx-4 flex  p-7": imageId,
            "h-auto rounded-lg": !imageId,
          })}
          style={{
            backgroundImage: `url(${backgroundImageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            wordBreak: "break-word",
          }}
        >
          {postData?.content?.text && (
            <div className="text-[14px] text-left leading-[24px] font-normal  py-2">
              <div
                key={postData?._id + "-tP-content"}
                dangerouslySetInnerHTML={{
                  __html: expanded
                    ? postData.content.text
                        .replace(/\n/g, "<br />")
                        .replace(
                          /#(\w+)/g,
                          '<span class="text-blue-500">#$1</span>'
                        )
                        .replace(
                          /(?:https?:\/\/)?(?:www\.)?([a-zA-Z0-9][-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&//=]*))/g,
                          (match) => {
                            const url = match.startsWith("http")
                              ? match
                              : `https://${match}`;
                            return `<a href="${url}" class="text-blue-500" target="_blank">${match}</a>`;
                          }
                        )
                    : `${postData.content.text
                        .slice(0, contentLimit)
                        .replace(/\r\n|\r|\n/g, "<br />")}${
                        postData?.content?.text?.length > contentLimit
                          ? "..."
                          : ""
                      }`
                        .replace(
                          /#(\w+)/g,
                          '<span class="text-blue-500">#$1</span>'
                        )
                        .replace(
                          /(https?:\/\/[^\s<>"']*[^.,!?;:\s<>"'])/g,
                          '<a href="$1" class="text-blue-500" target="_blank">$1</a>'
                        ),
                }}
              ></div>

              {postData?.content?.text?.length > contentLimit && (
                <div
                  key={postData?._id + "-tP-content-more"}
                  onClick={toggleExpanded}
                  className="text-[14px] font-medium text-blue-500 cursor-pointer"
                >
                  {expanded ? "...less" : "...more"}
                </div>
              )}
            </div>
          )}
        </div>

        {/* image */}
        {postData?.content?.image && (
          <PostSlider images={postData?.content?.image} />
        )}

        {/* Video */}
        {postData?.content?.video && (
          <VideoPost video_url={postData?.content?.video} />
        )}

        {postData?.likes?.length > 0 && (
          <div
            className="pt-2 text-[#525252] text-[10px] md:text-[14px]"
            onClick={() => setOpenLikesModal(true)}
          >
            {postData?.likes && (
              <div className="flex items-center space-x-2 mt-2">
                {/* Overlapping profile images */}
                <div className="flex -space-x-3">
                  {postData.likes.slice(0, 3).map((like, index) => (
                    <div
                      key={like._id}
                      className="w-8 h-8 rounded-full border bg-white border-white overflow-hidden"
                      style={{ zIndex: 10 - index }}
                    >
                      {like.profile_url ? (
                        <img
                          src={like.profile_url}
                          alt={`${like.fname} ${like.lname}`}
                          className="w-full h-full object-cover "
                        />
                      ) : (
                        <div className="w-full h-full bg-[#FFE175] flex items-center justify-center">
                          <span className="text-[10px] font-semibold text-[#141414]">
                            {like.fname?.[0]?.toUpperCase()}
                            {like.lname?.[0]?.toUpperCase()}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Like text */}
                <div className="text-[14px] text-[#525252] line-clamp-1 ">
                  Liked by{" "}
                  <span
                    onClick={() => setOpenLikesModal(true)}
                    className="cursor-pointer hover:text-blue-500 hover:underline font-medium"
                  >
                    {postData.likes.some((like) => like._id === userId)
                      ? `you${
                          postData.likes.length > 1
                            ? ` and ${postData.likes.length - 1} other${
                                postData.likes.length - 1 > 1 ? "s" : ""
                              }`
                            : ""
                        }`
                      : `${postData.likes[0]?.fname || ""} ${
                          postData.likes[0]?.lname || ""
                        }${
                          postData.likes.length > 1
                            ? ` and ${postData.likes.length - 1} other${
                                postData.likes.length - 1 > 1 ? "s" : ""
                              }`
                            : ""
                        }`}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {postData?.tags?.length > 0 && (
          <div className="mt-2 space-x-1">
            {postData?.tags?.map(
              (tag, index) =>
                tag.trim() !== "" && (
                  <div
                    key={index}
                    className="inline border-[#2F2A2A] border rounded-full pb-1 px-3"
                  >
                    <span className="text-[#141414] text-[10px] leading-[21px] font-normal mr-1">
                      {tag}
                    </span>
                  </div>
                )
            )}
          </div>
        )}

        {openLikesModal && (
          <LikesModal
            open={openLikesModal}
            onClose={() => setOpenLikesModal(false)}
            likes={postData.likes}
            postData={postData}
          />
        )}
      </div>
      <CommentItem postData={postData} />
    </div>
  );
};

export default TextPost;
