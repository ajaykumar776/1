
export const CHAT_EVENTS = {
  JOIN_CHAT: "joinChat",
  SEND_MESSAGE: "sendMessage",
  MESSAGE: "message",
  REACT_MESSAGE: "reactMessage",
  DELETE_MESSAGE: "deleteMessage",
  MESSAGE_REACTION: "messageReaction",
  MESSAGE_DELETED: "messageDeleted",
  NEW_CHAT: "newChat",
  REGISTER_USER: "registerUser",
};

export const POST_EVENT = {
  NEW_POST: "newPost",
  NEW_LIKE: "newLike",
  REMOVE_LIKE: "removeLike",
  NEW_COMMENT: "newComment",
  REMOVE_COMMENT: "removeComment",
  POLL_UPDATE: "pollUpdate",
  POST_DELETED: "postDeleted",
  UPDATE_POST: "updatePost",
};

export const USER_EVENT = {
  REGISTER: "registerUser",
  USER_STATUS: "userStatus",
}

export const NOTIFICATION_EVENT = {
  NEW_NOTIFICATION: "newNotification",
};

export const DASHBOARD_EVENTS = {
  EVENT_UPDATE: "eventUpdate",
}
