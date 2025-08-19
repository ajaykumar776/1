import React, { useEffect, useState, lazy, Suspense,  } from "react";
import { chatApi } from "services/chat_api";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { socket } from "utils/sockets/socket";
import { CHAT_EVENTS } from "utils/sockets/event";
import { useSortedMessages } from "hooks/useSortedMessages";
import { Download } from "lucide-react";
import { useToast } from "components/shared/ToastManager";
import DownArrow from "assets/IconComponents/DownArrow";
import chatMessICon from "../../assets/icons/chatMessIcon.svg";
import ChatFooter from "./ChatFooter";
import cx from "classnames";

// Lazy loaded
const TickIcon = lazy(() => import("../../assets/IconComponents/TickIcon"));
const ViewMoreOnVisible = lazy(() =>
  import("components/shared/ViewMoreOnVisible")
);

const ChatSkeleton = () => (
  <div className="p-4 space-y-3">
    {[...Array(8)].map((_, i) => (
      <div
        key={i}
        className={`flex ${i % 2 === 0 ? "justify-start" : "justify-end"}`}
      >
        <div className="w-[60%] h-[60px] bg-gray-200 rounded-lg animate-pulse" />
      </div>
    ))}
  </div>
);


const ChatMessages = ({
  chat,
  type,
  isMobile = false,
  setSelectedChat = () => {},
  handleChatReload,
}) => {
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const showToast = useToast();
  const { auth } = useSelector((state) => state.app);
  const currentUserId = localStorage.getItem("user_id") ?? auth?.user?._id;
  const navigate = useNavigate();
  const { messages, addMessages, resetMessages } = useSortedMessages(); // <-- use hook
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [isFirstLoad, setIsFirstLoad] = useState(true);
 
  const [isSending, setIsSending] = useState(false);


  

 

  const modifiedChat =
    type === "direct"
      ? {
          chatId: null,
          profile: chat.profile_url,
          contact_name: `${chat.fname} ${chat.lname}`,
          userId: chat._id,
          company_details: chat.company_details,
        }
      : {
          chatId: chat.chatId,
          profile: chat.profile,
          contact_name: chat.contact_name,
          userId: chat.userId,
          company_details: chat.company_details,
        };

  const {
    chatId,
    profile,
    contact_name,
    userId,
    company_details = [],
  } = modifiedChat;

  const fetchMessages = async () => {
    try {
      const params = { page: currentPage };
      type === "direct" ? (params.user_id = userId) : (params.chat_id = chatId);
      const res = await chatApi.getMessages(params);
      const newMessages = res?.response?.messages?.slice().reverse();
      if (newMessages?.length) {
        addMessages(newMessages);
      }
      const total = Math.ceil(res?.response?.total / 10);
      setTotalPages(total);
    } catch (err) {
      console.error("Failed to fetch messages", err);
    } finally {
      setIsFirstLoad(false);
    }
  };

  const handleViewMore = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

 const handleFormSubmit = async (e) => {
  e.preventDefault();
  if (!newMessage.trim() || isSending) return;
  setIsSending(true);
  const payload = {
    content: newMessage,
    media: { image: "", video: "", audio: "" },
    message_type: "text",
  };
  if (chatId) {
    payload.chat_id = chatId;
  } else {
    payload.receiver_id = userId;
  }
  try {
    const sentMessage = await chatApi.sendMessage(payload);
    if (sentMessage.response.status) {
      showToast(sentMessage.response?.error, "error");
      return;
    }
    addMessages([sentMessage?.response]);
    socket.emit(CHAT_EVENTS.SEND_MESSAGE, sentMessage?.response);
    setNewMessage("");

  } catch (err) {
    showToast(
      err?.response?.error || "Failed to send! Please try again",
      "error"
    );
  } finally {
    setIsSending(false);
  }
};


 useEffect(() => {
  if (!chatId && type !== "direct") return;
  fetchMessages();
  setNewMessage("");
  }, [currentPage, chatId]);

  useEffect(() => {
    resetMessages();
    setTotalPages(0);
    setCurrentPage(1);
    setIsFirstLoad(true);
  }, [chatId]);

  useEffect(() => {
    if (!chatId) return;
    socket.emit(CHAT_EVENTS.JOIN_CHAT, chatId);

    const handleNewMessage = (msg) => {
      console.log("New msg", msg);
  
      if (msg?.chat_id === chatId && msg.senderDetails._id !== currentUserId) {
        addMessages([msg]);
      }
    };

    socket.on(CHAT_EVENTS.MESSAGE, handleNewMessage);
    return () => {
      socket.off(CHAT_EVENTS.MESSAGE, handleNewMessage);
    };
  }, [chatId]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const preventWindowScroll = () => window.scrollTo(0, 0);
    window.addEventListener("scroll", preventWindowScroll);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("scroll", preventWindowScroll);
    };
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(date);
  };

  const groupMessagesByDate = (messages) =>
    messages.reduce((acc, msg) => {
      const dateLabel = formatDate(msg.createdAt);
      if (!acc[dateLabel]) acc[dateLabel] = [];
      acc[dateLabel].push(msg);
      return acc;
    }, {});

  const groupedMessages = groupMessagesByDate(messages);
  // if (Object.keys(groupedMessages).length === 0) return "No messages yet";

  const handelFirstMessage = async () => {
    const payload = {
      content: "Say hello!👋",
      media: { image: "", video: "", audio: "" },
      message_type: "text",
    };
    chatId ? (payload.chat_id = chatId) : (payload.receiver_id = userId);
    try {
      const sentMessage = await chatApi.sendMessage(payload);
      if (sentMessage.response.status) {
        showToast(sentMessage.response?.error, "error");
        return;
      }
      addMessages([sentMessage?.response]);
      socket.emit(CHAT_EVENTS.SEND_MESSAGE, sentMessage?.response);
      setNewMessage("");
    
    } catch (err) {
      showToast(
        err?.response?.error || "Failed to send ! please try again",
        "error"
      );
    }
  };

  const initials = contact_name?.split(" ")?.map((word) => word[0])?.join("")?.toUpperCase(); 


  return (
    <div className={`flex flex-col h-[90.5vh]  ${isMobile ? "h-screen" : ""}`}>
      <div className="flex items-center justify-between px-5 py-3 bg-white border-b shrink-0">
        <div className="flex items-center gap-x-3">
          {isMobile && (
            <button
              onClick={() => setSelectedChat(null)}
              className="cursor-pointer rotate-90"
              aria-label="Back"
            >
              <DownArrow className="w-5 h-5" />
            </button>
          )}
          <div className="w-12 h-12 rounded-full overflow-hidden border bg-[#FFD763] flex justify-center items-center text-white font-bold">
            {profile ? (
              <img
                src={profile}
                alt="User"
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                {initials}
              </>
            )}
          </div>
          <div className="text-left">
            <h1 className="text-sm md:text-base font-semibold">
              {contact_name}
            </h1>
            <p className="text-xs text-[#8F8F8F]">
              {company_details?.[0]?.industry ?? "NA"}
            </p>
          </div>
        </div>
        <button
          onClick={() => navigate(`/connext-profile/${userId}`)}
          className="text-[#5278FF] text-sm font-semibold cursor-pointer"
        >
          View Profile
        </button>
      </div>

      {/* Scrollable Middle Content */}

      <div
        id="MessageMainContent"
        className="flex-1 border p-2 overflow-y-auto scroll-smooth scrollbar-hide"
        style={{
          maxHeight: "calc(100vh - 200px)",
          display: "flex",
          flexDirection: "column-reverse",
        }}
      >
        {isFirstLoad ? (
          <ChatSkeleton />
        ) : 
        Object.keys(groupedMessages).length > 0 ? 
        (
          Object.entries(groupedMessages)
            .reverse()
            .map(([dateLabel, msgs], index) => (
              <div key={index}>
                <Suspense fallback={null}>
                  {currentPage < totalPages && index === 0 && (
                    <div className=" w-full flex justify-center items-center">
                       <ViewMoreOnVisible
                      elementID="MessageMainContent"
                      callBack={handleViewMore}
                    />
                    </div>
                  )}
                </Suspense>
                <div className="text-center text-[#525252] text-sm font-medium my-2 bg-[#FFFFFF] inline-block py-1 px-2 rounded-lg  ">
                  {dateLabel}
                </div>
                {msgs.map((msg, i) => {
                  const isMine = msg.senderDetails?._id === currentUserId;
                  const { media, message_type, createdAt, readBy } = msg;
                  return (
                    <div
                      key={i}
                      className={`flex gap-2 my-2 ${
                        isMine ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`flex items-center max-w-[80%] ${
                          isMine ? "flex-row-reverse" : "justify-end"
                        }`}
                      >
                        {!isMine && (
                          <div className="w-8 h-8 rounded-full border overflow-hidden">
                            {msg.senderDetails?.profile_urld ? (
                              <div className="w-8 h-8 rounded-full border overflow-hidden">
                                <img
                                  src={msg.senderDetails?.profile_urld}
                                  alt="User"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ) : (
                              <div className="w-8 h-8 bg-[#FFD763] flex justify-center items-center rounded-full text-[10px] font-seminbold">
                                {msg.senderDetails?.fname
                                  ?.charAt(0)
                                  ?.toUpperCase()}
                                {msg.senderDetails?.lname
                                  ?.charAt(0)
                                  ?.toUpperCase()}
                              </div>
                            )}
                          </div>
                        )}
                        <div
                          // className={` ${
                          //   isMine ? "bg-blue-400" : "bg-yellow-300"
                          // }`}
                          className={cx("p-2 space-y-1 mx-2 rounded-lg flex-1" , {
                            "bg-[#85B0FF]" : isMine,
                            "bg-[#FFD763]" : !isMine,
                            "!bg-transparent" : message_type === "image" || message_type === "docs" || message_type === "video",
                          }) }
                        >
                          {message_type === "image" && media?.image && (
                            <img
                              src={media.image}
                              alt="Sent"
                              className="min-w-[288px] max-w-[288px] min-h-[176px] max-h-[176px] rounded-lg border"
                            />
                          )}
                          {message_type === "docs" && (
                            <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                              <div className="bg-red-500 p-2 rounded-lg text-white">
                                PDF
                              </div>
                              <div className="flex-1 text-black truncate">
                                {media?.docs?.split("/").pop()}
                              </div>
                              <a
                                href={media?.docs}
                                target="_blank"
                                rel="noopener noreferrer"
                                download
                              >
                                <Download className="w-5 h-5 text-blue-500" />
                              </a>
                            </div>
                          )}
                          {message_type === "video" && (
                            <video
                              controls
                              className="w-[300px] h-[300px] rounded-lg border"
                              src={media?.video}
                            />
                          )}
                          {message_type === "text" && (
                            <div className="text-sm font-normal text-left break-all line-clamp-2">
                              {msg.content.split(/\s+/).map((word, i) =>
                                word.startsWith("http") ? (
                                  <a
                                    key={i}
                                    href={word}
                                    target="_blank"
                                    className="text-blue-600 underline"
                                  >
                                    {word}
                                  </a>
                                ) : (
                                  <span key={i}> {word} </span>
                                )
                              )}
                            </div>
                          )}



                          
                          <div className="text-[10px] text-right flex items-center gap-1 justify-end">
                            {new Intl.DateTimeFormat("en-US", {
                              hour: "2-digit",
                              minute: "2-digit",
                            }).format(new Date(createdAt))}
                            {isMine && readBy?.includes(currentUserId) && (
                              <Suspense fallback={<span>✓</span>}>
                                <TickIcon color="green" />
                              </Suspense>
                            )}
                          </div>



                        </div>
                      </div>
                    </div>
                  );
                })}


              </div>
            ))
        ) : (
          <div className="flex items-center w-[85%] gap-x-5 ml-2">
            <img
              src={chatMessICon}
              alt="Chat Icon"
              className="w-16 h-16 object-cover"
            />
            <div className="text-left">
              <h1 className=" text-[16px] md:text-[18px] font-medium">
                Say hello to your connections
              </h1>
              <p className="text-[16px] md:text-[16px]">
                You have been awfully quiet there! Why don’t you break the ice
                by introducing yourself and your business?
              </p>
              <button
                onClick={handelFirstMessage}
                className="bg-black text-white px-4 py-2 rounded-full mt-2"
              >
                Say hello!👋
              </button>
            </div>
          </div>
        )}


      </div>

      {/* Fixed Footer */}

     <ChatFooter handleFormSubmit={handleFormSubmit} chat={chat} newMessage={newMessage} setNewMessage={setNewMessage} isSending={isSending} />
    </div>
  );
};

export default ChatMessages;
