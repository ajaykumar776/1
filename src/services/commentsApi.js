import Auth_API from "../services/apiConfig";

export const fetchComments = (postId) => Auth_API.get(`/post/comments/${postId}`);
export const createComment = (postId, comment) => Auth_API.post(`/post/comment/${postId}`, comment);
export const likeComment = (commentId) => Auth_API.post(`/post/comment/like/${commentId}`);
export const unlikeComment = (commentId) => Auth_API.post(`/post/comment/unlike/${commentId}`);

export const fetchReplies = (commentId) => Auth_API.get(`/post/replies/${commentId}`);
export const addReply = (commentId, reply) => Auth_API.post(`/post/reply/${commentId}`, reply);
export const likeReply = (replyId) => Auth_API.post(`/post/like/reply/${replyId}`);
export const unlikeReply = (replyId) => Auth_API.post(`/post/unlike/reply/${replyId}`);
