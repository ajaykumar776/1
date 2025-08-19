import useClickOutside from "hooks/useClickOutside";
import React, { useEffect, useRef, useState } from "react";
import sendIcon from "../../assets/icons/sendIcon.svg";

const ChatFooter = ({
  handleFormSubmit = () => {},
  chat,
  newMessage,
  setNewMessage,
  isSending,
}) => {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  const documentInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);

  useClickOutside(dropdownRef, () => {
    setShowDropdown(false);
    setShowEmojiPicker(false);
  });

  const emojiList = ["😀", "😂", "😍", "👍", "🎉", "🔥", "🙏", "😎"];

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, [chat]);

  const handleEmojiClick = (emoji) => {
    setNewMessage((prev) => prev + emoji);
    setShowEmojiPicker(false);
    inputRef.current?.focus();
  };

  const handleDropdownSelect = (type) => {
    setShowDropdown(false);
    if (type === "document") documentInputRef.current?.click();
    if (type === "image") imageInputRef.current?.click();
    if (type === "video") videoInputRef.current?.click();
  };

  const handleFileUpload = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;
    setSelectedFile({ file, type });
  };

  const removeSelectedFile = () => {
    setSelectedFile(null);
  };

  const formatSize = (size) => {
    if (size >= 1048576) return `${(size / 1048576).toFixed(1)} MB`;
    if (size >= 1024) return `${(size / 1024).toFixed(1)} KB`;
    return `${size} B`;
  };

  const getFileIcon = (type) => {
    switch (type) {
      case "image":
        return "🖼️";
      case "video":
        return "🎥";
      case "document":
        return "📄";
      default:
        return "📁";
    }
  };

  return (
    <div className="bg-[#FAFAFA] pt-1">

        {selectedFile && (
        <div className="flex items-center gap-3 bg-white mx-4 px-4 py-2 rounded border">
          <span className="text-xl">{getFileIcon(selectedFile.type)}</span>
          <div className="flex-1 truncate text-sm">
            {selectedFile.file.name} — {formatSize(selectedFile.file.size)}
          </div>
          <button
            onClick={removeSelectedFile}
            className="text-red-500 text-xs font-semibold"
          >
            Cancel
          </button>
        </div>
      )}



      <div ref={dropdownRef} className="shrink-0 relative flex items-start justify-center px-4 w-full">


        {/* Image uploading feature */}

        {/* <div
          className="text-[32px] font-light opacity-55 p-3  -mt-2 cursor-pointer hover:opacity-100"
          onClick={() => {
            setShowDropdown((prev) => !prev);
            setShowEmojiPicker(false);
          }}
        >
          {showDropdown ? "×" : "+"}
        </div> */}

        {/* Dropdown Menu */}
        {showDropdown && (
          <div className="absolute bottom-[60px] left-1 bg-white border rounded-lg shadow-md w-48 z-50">
            {["document", "image", "video"].map((type) => (
              <button
                key={type}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                onClick={() => handleDropdownSelect(type)}
              >
                {getFileIcon(type)} {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        )}

        {/* Hidden Inputs */}
        <input
          type="file"
          ref={documentInputRef}
          accept=".pdf,.doc,.docx"
          style={{ display: "none" }}
          onChange={(e) => handleFileUpload(e, "document")}
        />
        <input
          type="file"
          ref={imageInputRef}
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) => handleFileUpload(e, "image")}
        />
        <input
          type="file"
          ref={videoInputRef}
          accept="video/*"
          style={{ display: "none" }}
          onChange={(e) => handleFileUpload(e, "video")}
        />

        {/* Input + Emoji + Send */}
        <form
          onSubmit={handleFormSubmit}
          className="flex items-center gap-x-3 flex-1 h-full p-2"
        >
          <div className="bg-white flex items-center p-2 w-full border rounded-lg mx-2 gap">
            {/* <div
              className="shrink-0 cursor-pointer mr-3"
              onClick={() => {
                setShowEmojiPicker((prev) => !prev);
                setShowDropdown(false);
              }}
            >
              😊 
            </div> */}
            <input
              ref={inputRef}
              type="text"
              placeholder="Type a message..."
              className="flex-1 outline-none bg-transparent"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <button type="submit" className="shrink-0" disabled={isSending}>
              <img src={sendIcon} alt="Send" className="w-6 h-6" />
            </button>
          </div>

          {/* Emoji Picker */}
          {showEmojiPicker && (
            <div className="absolute bottom-[60px] left-4 z-50 bg-white border rounded shadow p-2 flex flex-wrap gap-2 max-w-[200px]">
              {emojiList.map((emoji, index) => (
                <button
                  key={index}
                  onClick={() => handleEmojiClick(emoji)}
                  className="text-xl hover:scale-110 transition-transform"
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </form>
      </div>

      
      
      
    </div>
  );
};

export default ChatFooter;
