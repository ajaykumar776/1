import React, { useCallback, useEffect, useState } from "react";
import ChatMessages from "./ChatMessages";
import { chatApi } from "services/chat_api";
import searchIcon from "../../assets/icons/searchIcon.svg";
import { ChatListItem } from "./ChatSidebar";
import { socket } from "utils/sockets/socket";
import { CHAT_EVENTS } from "utils/sockets/event";
import chatbg from "../../assets/images/chatBg.svg";
import emptyChat from "../../assets/images/emptyChat.svg";
import { useSearchParams, useNavigate } from "react-router-dom";
import { getUserProfile } from "services/user_api";
import { useDispatch, useSelector } from "react-redux";
import { fetchNotifications } from "@feature/slice/notificationSlice";
import {
  fetchChatContacts,
  setSearchQuery,
  nextPage,
  resetContacts,
  prependContact,
} from "@feature/slice/chatContactsSlice";

const ChatUI = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const type = searchParams.get("type");
  const userId = searchParams.get("userId");
  const dispatch = useDispatch();

  const {
    contacts,
    loading,
    page,
    hasMore,
    searchQuery,
  } = useSelector((state) => state.chatContacts);

  const [selectedChat, setSelectedChat] = useState(null);

  const removeSearchParams = () => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.delete("type");
    newSearchParams.delete("userId");
    setSearchParams(newSearchParams);
  };

  const getChatProfile = async () => {
    try {
      if (!userId) return;
      const data = await getUserProfile(userId);
      setSelectedChat(data.response.profile);
    } catch (err) {
      console.error("Failed to fetch chat profile", err);
    }
  };

  useEffect(() => {
    const handleNewChatThread = (newChat) => {
      const incomingThread = newChat?.newChat?.[0];
      console.log("incomingThread", incomingThread);
      if (!incomingThread) return;
      dispatch(prependContact(incomingThread));
    };

    socket.on(CHAT_EVENTS.NEW_CHAT, handleNewChatThread);

    return () => {
      socket.off(CHAT_EVENTS.NEW_CHAT, handleNewChatThread);
    };
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchChatContacts());
    if (userId && type === "direct") {
      getChatProfile();
    }
  }, [dispatch, userId, type]);

  const handleSearch = (event) => {
    const query = event.target.value.toLowerCase();
    dispatch(setSearchQuery(query));
    dispatch(resetContacts());
    dispatch(fetchChatContacts());
  };

  const handleChatClick = useCallback(
    (chat) => {
      if (!chat?.userId) return console.error("Chat userId is missing");
      dispatch(fetchNotifications());
      dispatch(fetchChatContacts());
      removeSearchParams();
      setSelectedChat(chat);
      socket.emit(CHAT_EVENTS.JOIN_CHAT, chat.userId);
      const userId = chat?.userId;
      if (userId) {
        const url = new URL(window.location.href);
        url.searchParams.set("type", "direct");
        url.searchParams.set("userId", userId);
        window.history.pushState({}, "", url);
      }
    },
    [dispatch]
  );

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollHeight - scrollTop <= clientHeight + 50 && hasMore && !loading) {
      dispatch(nextPage());
      dispatch(fetchChatContacts());
    }
  };

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="bg-white h-full">
      <div className="grid grid-cols-12 w-full min-h-[90vh] overflow-hidden">
        {/* Sidebar */}
            
        <div className={`col-span-12 md:col-span-4 p-2 border-r ${isMobile && selectedChat ? 'hidden' : ''}`}>
          {contacts.length > 0 ? (
            <div className="relative p-2 mt-2 flex items-center bg-[#FAFAFA] rounded-full">
              <img src={searchIcon} alt="search" className="w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name"
                className="w-full pl-4 outline-none bg-transparent"
                value={searchQuery}
                onChange={handleSearch}
              />
            </div>
          ):""}

          <div className="mt-4 h-[calc(100%-60px)] overflow-y-auto" onScroll={handleScroll}>
            <div className="space-y-2">
              {loading && contacts.length === 0 ? (
                Array.from({ length: 7 }).map((_, index) => <ChatListItemSkeleton key={index} />)
              ) : contacts.length > 0 ? (
                contacts.map((chat, index) => (
                  <div
                    key={`chat-${chat.id}-${index}`}
                    onClick={() => handleChatClick(chat)}
                    className={`cursor-pointer ${selectedChat?.chatId === chat.chatId || selectedChat?._id === chat.userId ? "bg-[#F7F7F7] rounded-lg px-2" : "px-2"}`}
                  >
                    <ChatListItem chat={chat} />
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center space-y-4 mt-20">
                  <img src={emptyChat} alt="Empty Chat" className="w-1/2 mx-auto" />
                  <h2 className="text-[20px] font-medium">No active conversations!</h2>
                  <p className="text-[#666666] w-[80%] mx-auto">
                    Start a conversation with your connections now!
                  </p>
                  <button
                    onClick={() => navigate("/connext#explore")}
                    className="bg-black rounded-full hover:bg-blue-700 text-white font-medium py-2 px-4"
                  >
                    View connections
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Chat window */}
        <div
          className={`col-span-12 md:col-span-8 bg-cover bg-[#f2f2f8] ${isMobile && !selectedChat ? 'hidden' : ''}`}
          style={{ backgroundImage: `url(${chatbg})` }}
        >
          {selectedChat ? (
            isMobile ? (
              <div className="fixed z-50 top-0 left-0 w-full h-screen bg-white">
                <ChatMessages chat={selectedChat} type={type} isMobile={isMobile} setSelectedChat={setSelectedChat} />
              </div>
            ) : (
              <ChatMessages chat={selectedChat} type={type} isMobile={isMobile} setSelectedChat={setSelectedChat} />
            )
          ) : (
            <p className="text-center text-gray-500 p-6"></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatUI;

export const ChatListItemSkeleton = () => (
  <div className="py-2 flex justify-between items-center animate-pulse">
    <div className="flex justify-start items-center gap-x-3 flex-1">
      <div className="w-9 md:w-12 h-9 md:h-12 bg-gray-300 rounded-full" />
      <div className="flex flex-col gap-2 flex-1">
        <div className="h-4 bg-gray-300 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-2/3" />
      </div>
    </div>
    <div className="flex flex-col items-end gap-2 mr-3">
      <div className="h-3 w-10 bg-gray-300 rounded" />
      <div className="h-4 w-4 bg-gray-400 rounded-full" />
    </div>
  </div>
);
