import React, { useState } from "react";
import LikeIcon from "../../../assets/IconComponents/LikeIcon";
import CommentIcon from "../../../assets/IconComponents/CommentIcon";
import classNames from "classnames";
import { useDispatch, useSelector } from "react-redux";
import {
  togglelikePost,
  createComment,
  updateCountforComment,
} from "@feature/slice/postSlice";
import Auth_API from "../../../services/apiConfig";
import { useNavigate } from "react-router-dom";
import SelectInput from "components/shared/SelectInput";

const YourComment = ({
  handleCommentSubmit,
  commentInput,
  setCommentInput,
  cUser,
}) => {
  const navigate = useNavigate();
  return (
    <form
      onSubmit={handleCommentSubmit}
      className={classNames(
        "w-full inline-flex items-center justify-between gap-x-4"
      )}
    >
      <div
        className="w-8 h-8 rounded-full overflow-hidden shrink-0 bg-[#FFD763] flex justify-center items-center cursor-pointer"
        onClick={() => navigate(`/connext-profile/${cUser?._id}`)}
      >
        {/* <img
          src="https://d1muf25xaso8hp.cloudfront.net/https%3A%2F%2F406613acaf18756ba43698c47fe4ee68.cdn.bubble.io%2Ff1727245919192x768811847069971200%2Flogo%2520%25282%2529.png?w=48&h=48&auto=compress&dpr=2&fit=max"
          alt="your_img"
          className="object-contain "
        /> */}
        {cUser?.profile_url ? (
          <img
            src={cUser?.profile_url}
            alt={cUser?.fname}
            className="object-cover w-full h-full"
          />
        ) : (
          <span className="text-[#141414] font-semibold text-[12px] leading-none ">
            {cUser?.fname[0]?.toUpperCase()}
            {cUser?.lname[0]?.toUpperCase()}
          </span>
        )}
      </div>
      <input
        type="text"
        value={commentInput}
        onChange={(e) => setCommentInput(e.target.value)}
        placeholder="Write a comment"
        className="w-full flex-1 py-1 px-3 border border-black my-2 text-[14px] rounded-full outline-none focus:ring-0"
      />

      <button type="submit" className="shrink-0">
        <img
          src="https://406613acaf18756ba43698c47fe4ee68.cdn.bubble.io/f1683272014784x744111391119761700/post.svg"
          alt="comment_don"
          className="object-contain"
        />
      </button>
    </form>
  );
};

const ReplyComment = ({
  cUser,
  handleReplySubmit,
  replyInput,
  setReplyInput,
}) => {
  const {
    auth: { user: ChUser },
  } = useSelector((state) => state.app);
  const navigate = useNavigate();
  return (
    <form
      onSubmit={handleReplySubmit}
      className={classNames(
        "w-full inline-flex items-center justify-between gap-x-4"
      )}
    >
      <div
        className="w-8 h-8 rounded-full overflow-hidden shrink-0 bg-[#FFD763] flex justify-center items-center cursor-pointer"
        onClick={() => navigate(`/connext-profile/${ChUser?._id}`)}
      >
        {ChUser?.profile_url ? (
          <img
            src={ChUser?.profile_url}
            alt={ChUser?.fname}
            className="object-cover w-full h-full"
          />
        ) : (
          <span className="text-[#141414] font-semibold text-[12px] leading-none ">
            {ChUser?.fname[0]?.toUpperCase()}
            {ChUser?.lname[0]?.toUpperCase()}
          </span>
        )}
      </div>
      <input
        type="text"
        value={replyInput}
        onChange={(e) => setReplyInput(e.target.value)}
        placeholder="Write a comment"
        className="w-full flex-1 py-1 px-3 border border-black my-2 text-[14px] rounded-full outline-none focus:ring-0"
      />

      <button type="submit" className="shrink-0">
        <img
          src="https://406613acaf18756ba43698c47fe4ee68.cdn.bubble.io/f1683272014784x744111391119761700/post.svg"
          alt="comment_don"
          className="object-contain"
        />
      </button>
    </form>
  );
};

const Comment = ({
  comment,
  handleCommentLikes,
  handleRepliesClick,
  visibleRepliesId,
  replies,
  handleReplySubmit,
  replyInput,
  setReplyInput,
  setReplies,
}) => {
  const navigate = useNavigate();
  const {
    auth: { user: cUser },
  } = useSelector((state) => state.app);
  const handleReplyLike = async (rid) => {
    const commentId = Object.keys(replies).find((cid) =>
      replies[cid].some((reply) => reply._id === rid)
    );
    if (!commentId) return; // If no matching comment is found, exit

    // Find the reply by its id
    const reply = replies[commentId].find((reply) => reply._id === rid);
    const isCurrentlyLiked = reply?.isLiked;

    // Optimistically update the state
    setReplies((prevReplies) => ({
      ...prevReplies,
      [commentId]: prevReplies[commentId].map((reply) =>
        reply._id === rid
          ? {
              ...reply,
              isLiked: !isCurrentlyLiked,
              likeCount: isCurrentlyLiked
                ? (reply.likeCount || 0) - 1
                : (reply.likeCount || 0) + 1,
            }
          : reply
      ),
    }));

    try {
      // Determine the API URL based on the optimistic state
      const apiUrl = isCurrentlyLiked
        ? `/post/Like/reply/${rid}`
        : `/post/like/reply/${rid}`;

      const response = await Auth_API.post(apiUrl);

      if (response.status !== 200) {
        // If API call failed, revert the optimistic update
        setReplies((prevReplies) => ({
          ...prevReplies,
          [commentId]: prevReplies[commentId].map((reply) =>
            reply._id === rid
              ? {
                  ...reply,
                  isLiked: isCurrentlyLiked, // Revert to original state
                  likeCount: isCurrentlyLiked
                    ? (reply.likeCount || 0) + 1
                    : (reply.likeCount || 0) - 1,
                }
              : reply
          ),
        }));
        console.error("Failed to toggle like status. Status:", response.status);
      }
    } catch (error) {
      // If there's an error, also revert the optimistic update
      setReplies((prevReplies) => ({
        ...prevReplies,
        [commentId]: prevReplies[commentId].map((reply) =>
          reply._id === rid
            ? {
                ...reply,
                isLiked: isCurrentlyLiked, // Revert to original state
                likeCount: isCurrentlyLiked
                  ? (reply.likeCount || 0) + 1
                  : (reply.likeCount || 0) - 1,
              }
            : reply
        ),
      }));
      console.error("Error toggling like status:", error);
    }
  };

  return (
    <div
      key={comment._id}
      className="flex justify-start items-start gap-x-4 my-2"
    >
      {/* Avatar Section */}
      <div className="">
        <div
          className="w-[35px] h-[35px] bg-[#FFE175] shrink-0 rounded-full flex justify-center items-center overflow-hidden cursor-pointer"
          onClick={() => navigate(`/connext-profile/${comment?.author?._id}`)}
        >
          {comment?.author?.profile_url ? (
            <img
              src={comment?.author?.profile_url}
              alt="Profile"
              className="w-full h-full rounded-full"
            />
          ) : (
            <span className="text-[14px] leading-[24px] font-semibold ">
              {comment?.author?.fname.charAt(0)?.toUpperCase()}
              {comment?.author?.lname.charAt(0)?.toUpperCase()}
            </span>
          )}
        </div>
        
      </div>

      {/* Comment Text Section */}
      <div className="w-full text-[14px] text-left leading-[135%] ">
        <div className="bg-[rgba(235,235,235,0.3)] w-full shadow-[inset_0px_0px_0px_1px_rgb(235,235,235)] justify-start rounded-[10px] p-[10px]">
          <h2
            className="font-semibold cursor-pointer hover:underline inline-block"
            onClick={() => navigate(`/connext-profile/${comment?.author?._id}`)}
          >
            {comment?.author?.fname} {comment?.author?.lname}{" "}
          </h2>
          <p
            className="text-justify leading-relaxed text-[14px]"
            dangerouslySetInnerHTML={{
              __html: comment?.text
                ?.replace(/\n/g, "<br />")
                .replace(
                  /(https?:\/\/[^\s<>"']*[^.,!?;:\s<>"'])/g,
                  '<a href="$1" target="_blank" rel="noopener noreferrer" class="text-[#4A8CF6] underline break-words">$1</a>'
                ),
            }}
          ></p>
        </div>

        {/* Like and Reply Buttons */}
        <div className="flex gap-4 my-2 justify-start items-center ">
          <div
            className="flex gap-2 cursor-pointer"
            onClick={() => handleCommentLikes(comment?._id)}
          >
            <LikeIcon liked={comment.isLiked} />
            {comment?.likeCount} {comment.isLiked ? "Like" : "Like"}
          </div>

          <div
            className="flex gap-2 cursor-pointer"
            onClick={() => handleRepliesClick(comment._id)}
          >
            <CommentIcon /> {comment?.repliesCount} Replies
          </div>
        </div>

        {/* Show Replies Section */}
        {visibleRepliesId === comment._id && (
          <div className="w-full text-[14px] text-left leading-[135%] pl-10 ">
            {/* Map through replies */}
            {replies[comment._id]?.map((reply, index) => (
              <div key={index}>
                <div className="flex items-center gap-x-2 ">
                  <div
                    className="w-[35px] h-[35px] bg-[#FFE175] shrink-0 rounded-full flex justify-center items-center overflow-hidden cursor-pointer"
                    onClick={() =>
                      navigate(`/connext-profile/${reply?.author?._id}`)
                    }
                  >
                    {reply?.author?.profile_url ? (
                      <img
                        src={reply?.author?.profile_url}
                        alt="Profile"
                        className="w-full h-full rounded-full"
                      />
                    ) : (
                      <span className="text-[14px] leading-[24px] font-semibold cursor-pointer ">
                        {reply?.author?.fname?.charAt(0)?.toUpperCase()}
                        {reply?.author?.lname?.charAt(0)?.toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="bg-[rgba(235,235,235,0.3)] w-full my-2  shadow-[inset_0px_0px_0px_1px_rgb(235,235,235)] justify-start rounded-[10px] p-[10px]">
                    <h2
                      className="font-semibold cursor-pointer hover:underline inline-block"
                      onClick={() =>
                        navigate(`/connext-profile/${reply?.author?._id}`)
                      }
                    >
                      {reply?.author?.fname} {reply?.author?.lname}
                    </h2>
                    <p className="text-justify leading-relaxed text-[14px]">
                      {reply?.text
                        ?.split(/(https?:\/\/[^\s<>"']*[^.,!?;:\s<>"'])/g)
                        .filter(Boolean)
                        .map((part, index) =>
                          part.match(
                            /^(https?:\/\/[^\s<>"']*[^.,!?;:\s<>"'])$/
                          ) ? (
                            <a
                              key={index}
                              href={part}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#4A8CF6] underline break-words"
                            >
                              {part}
                            </a>
                          ) : (
                            <span key={index}>{part}</span>
                          )
                        )}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 mt-2 cursor-pointer pl-10">
                  <button
                    className="flex justify-center items-center gap-x-2"
                    onClick={() => handleReplyLike(reply._id)}
                  >
                    <LikeIcon liked={reply.isLiked} />
                    {reply.likeCount} {reply.isLiked ? "Like" : "Like"}
                  </button>
                </div>
              </div>
            ))}

            {/* Your comment form */}
            <ReplyComment
              comment={comment}
              handleReplySubmit={(e) => handleReplySubmit(e, comment._id)}
              replyInput={replyInput}
              setReplyInput={setReplyInput}
            />
          </div>
        )}
      </div>
    </div>
  );
};

const CommentItem = ({ postData }) => {
  const dispatch = useDispatch();

  const {
    auth: { user: cUser },
  } = useSelector((state) => state.app);
  const Community_Admin = (cUser?.bubble_ref_data?.communityAdmin == "Yes" || cUser?.email == 'sivakolundhu@quantumleap.co.in' ) ? true : false;

  const [isCommentBoxVisible, setCommentBoxVisible] = useState(false);
  const [areCommentsVisible, setCommentsVisible] = useState(false);
  const [commentInput, setCommentInput] = useState("");
  const [postId] = useState(postData._id);
  const [comments, setComments] = useState([]);
  const [replies, setReplies] = useState({});
  const [visibleRepliesId, setVisibleRepliesId] = useState(null);
  const [replyInput, setReplyInput] = useState("");
  const [localPost, setLocalPost] = useState(postData || {});

  const [communityUser, setCommunityUser] = useState("");

  // Fetch comments
  const fetchComments = async () => {
    try {
      const response = await Auth_API.get(`/post/comments/${postId}`);
      if (response.status === 200) {
        const updatedComments = response.data.response.comments.map(
          (comment) => ({
            ...comment,
            isLiked:
              comment.likes?.some((like) => like?._id === cUser?._id) || false,
          })
        );

        setComments(updatedComments);
      }
    } catch (error) {
      console.error("Error fetching comments:", error);
    }
  };

  // Fetch replies
  const fetchReplies = async (cid) => {
    try {
      const response = await Auth_API.get(`/post/replies/${cid}`);
      if (response.status === 200) {
        const updatedReplies = response.data.response.comments.map((reply) => ({
          ...reply,
          isLiked:
            reply.likes?.some((like) => like?._id === cUser?._id) || false,
        }));

        setReplies((prev) => ({
          // ...prev,
          [cid]: updatedReplies,
        }));
      }
    } catch (error) {
      console.error("Error fetching replies:", error);
    }
  };

  // Submit new comment
  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentInput.trim()) return;


    console.log({ postId, comment: { text: commentInput }, community_user: communityUser })
    
    dispatch(createComment({ postId, comment: { text: commentInput }, community_user: communityUser }))
      .unwrap()
      .then(() => {
        fetchComments(); // Refresh comments properly
        setCommentsVisible(true);
        dispatch(
          updateCountforComment({
            postId,
            type: "commentCount",
            count: postData.commentCount + 1, // Update count
          })
        );
      })
      .catch((err) => console.error("Error adding comment:", err));

    setCommentInput("");
  };

  // Submit new reply
  const handleReplySubmit = async (e, cid) => {
    e.preventDefault();
    if (!replyInput.trim()) return;

    const newReply = {
      _id: cid,
      text: replyInput,
      author: {
        _id: cUser._id,
        fname: cUser.fname,
        lname: cUser.lname,
        profile_url: cUser.profile_url,
      },
      comment_id: cid,
      likeCount: 0,
      isLiked: false,
      created_at: new Date().toISOString(),
    };

    // // Optimistically add reply
    // setReplies((prev) => ({
    //   ...prev,
    //   [cid]: [newReply, ...(prev[cid] || [])],
    // }));

    //  Update repliesCount of the comment immediately
    setComments((prev) =>
      prev.map((comment) =>
        comment._id === cid
          ? { ...comment, repliesCount: (comment.repliesCount || 0) + 1 }
          : comment
      )
    );

    try {
      const response = await Auth_API.post(`/post/reply/${cid}`, {
        text: replyInput,
        authorId: cUser._id,
      });
      if (response.status) {
        fetchReplies(cid); // optional re-sync
      }
    } catch (error) {
      console.error("Error adding reply:", error);
    }

    setReplyInput("");
  };

  // Handle showing replies
  const handleRepliesClick = (cid) => {
    setVisibleRepliesId((prevId) => (prevId === cid ? null : cid));

    if (visibleRepliesId !== cid) {
      fetchComments(); // 🆕 refresh comments again
      fetchReplies(cid); // fetch replies for that specific comment
    }
  };

  // Handle showing comments
  const handleCommentsClick = () => {
    setCommentsVisible(!areCommentsVisible);
    if (!areCommentsVisible) fetchComments();
  };

  // Handle liking comment
  const handleCommentLikes = async (cid) => {
    setComments((prev) =>
      prev.map((comment) =>
        comment._id === cid
          ? {
              ...comment,
              isLiked: !comment.isLiked,
              likeCount: comment.isLiked
                ? (comment.likeCount || 1) - 1
                : (comment.likeCount || 0) + 1,
            }
          : comment
      )
    );

    try {
      const comment = comments.find((c) => c._id === cid);
      const apiUrl = comment?.isLiked
        ? `/post/comment/Like/${cid}`
        : `/post/comment/like/${cid}`;

      await Auth_API.post(apiUrl);
    } catch (error) {
      console.error("Error toggling comment like:", error);
    }
  };

  return (
    <div>
      {/* Like + Comment Buttons */}
      <div className="border-t border-[#EBEBEB] -mx-4 my-2 pt-4 px-4 flex justify-between items-center text-sm text-[#141414]">
        <div className="flex gap-4">
          <div
            onClick={() => {
              const alreadyLiked = localPost?.likes?.some(
                (like) => like?._id === cUser?._id
              );

              // Optimistic UI Update
              setLocalPost((prev) => ({
                ...prev,
                likeCount: alreadyLiked
                  ? prev.likeCount - 1
                  : prev.likeCount + 1,
                likes: alreadyLiked
                  ? prev.likes.filter((like) => like._id !== cUser._id)
                  : [...prev.likes, { _id: cUser._id }],
              }));

              // Dispatch Redux + Call API
              dispatch(
                togglelikePost({
                  postId: localPost?._id,
                  status: alreadyLiked,
                  user: cUser,
                  // Removed Because of Multiple Parallel likes 
                  // params : {
                  //   community_user : communityUser
                  // }
                })
              );
            }}
            className="flex gap-2 cursor-pointer"
          >
            <LikeIcon
              liked={
                !!postData?.likes?.some((like) => like?._id === cUser?._id)
              }
            />{" "}
            {postData?.likeCount} Like
          </div>

          <div
            onClick={() => setCommentBoxVisible(!isCommentBoxVisible)}
            className="flex gap-2 cursor-pointer"
          >
            <CommentIcon /> Comment
          </div>
        </div>

        <div className="flex gap-4 justify-center items-center">
          <div
            onClick={handleCommentsClick}
            className="cursor-pointer shrink-0 "
          >
            {postData.commentCount} comments
          </div>

          {Community_Admin && (
            <div className="w-[200px]">
              <SelectInput
                placeholder="Select Type"
                label="Comment as:"
                id="category"
                options={[
                  { label: "Rajiv Talreja", value: "rajiv" },
                  { label: "Karan Hasija", value: "karan" },
                  { label: "QL One", value: "qlone" },
                ]}
                value={communityUser}
                className="!h-[47px] !border-gray-300"
                onChange={(e) => setCommunityUser(e.target.value)}
              />
            </div>
          )}
        </div>
      </div>

      {/* Comment Input */}
      {isCommentBoxVisible && (
        <YourComment
          cUser={cUser}
          commentInput={commentInput}
          setCommentInput={setCommentInput}
          handleCommentSubmit={handleCommentSubmit}
        />
      )}

      {/* Comments List */}
      {areCommentsVisible &&
        comments.map((comment) => (
          <Comment
            key={comment._id}
            comment={comment}
            handleCommentLikes={handleCommentLikes}
            handleRepliesClick={handleRepliesClick}
            visibleRepliesId={visibleRepliesId}
            replies={replies}
            handleReplySubmit={handleReplySubmit}
            replyInput={replyInput}
            setReplyInput={setReplyInput}
            setReplies={setReplies}
          />
        ))}
    </div>
  );
};

export default CommentItem;
