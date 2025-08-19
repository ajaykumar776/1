import React, { useRef, useState } from "react";
import cancelNoteImg from "assets/images/cancelNoteImg.svg";
import Modal from "components/shared/Model";
import CommonBtn from "components/shared/CommonBtn";
import saveIcon from "assets/icons/saveIcon.svg";
import unsaveIcon from "assets/icons/unsaveIcon.svg";
import reportIcon from "assets/icons/reportIcon.svg";
import useClickOutside from "hooks/useClickOutside";
import { postApi } from "services/post_api";
import { useDispatch, useSelector } from "react-redux";
import deleteImg from "assets/images/deleteIcon.svg";
import CreatePost from "./CreatePost";
import { deleteAPost, updatePostkey } from "@feature/slice/postSlice";
import deleteIcon from "../../../assets/icons/deleteHome.svg";
import editIcon from "../../../assets/icons/editIconHome.svg";
import ReportPost from "../ReportPost";
import { connectionReject } from "services/connextApi";
import { useNavigate } from "react-router-dom";
import { useToast } from "components/shared/ToastManager";
import ConnextIcon from "assets/icons/connectIcon.svg";
import removeConnectionimg from "../../../assets/icons/removeConnection.svg";
import cx from "classnames";
import { useLocation } from "react-router-dom";
import { useModal } from "hooks/Modal";
import SaveModal from "./SavePostModel";
import RemoveConnection from "./RemoveConnection";

const tags = [
  "👋 Say Hello",
  "☁️ General Discussion",
  "🥂 Wins",
  "❓ Ask a Question",
  "👏 Appreciation",
  "🤔 Looking for",
  "🙏 Grateful",
];



const DotsMenu = ({
  author_id,
  post_id,
  isSaved,
  connection_status,
  connection_id,
  community_post = false,
}) => {
  const {
    auth: { user: cUser },
  } = useSelector((state) => state.app);
  const Community_Admin =
    cUser?.bubble_ref_data?.communityAdmin === "Yes" ||
    cUser?.email === "sivakolundhu@quantumleap.co.in"
      ? true
      : false;

  const navigate = useNavigate();

  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const [isMenuVisible, setMenuVisible] = useState(false);
  // const [savePost, setSavePost] = useState(false);
  const [reportPost, setReportPost] = useState(false);
  const [deletePost, setDeletePost] = useState(false);
  const [isPost, setIsPost] = useState(false);
  const  {openModal, closeModal} = useModal()


  const [removeConnection, setRemoveConnection] = useState(false);

  useClickOutside([dropdownRef, buttonRef], () => setMenuVisible(false));

  const handleConnectionAction = async (connection_status) => {
    if (connection_status === 0) {
      navigate(`/connext-profile/${author_id}`);
    } else if (connection_status === 1) {
      navigate(`/connext-profile/${author_id}`);
    } else if (connection_status === 2) {
      OpenRemoveModal();
    }
  };

   const OpenSaveModal = () => {
    openModal("My Modal Title", <SaveModal closeModal={closeModal}  post_id={post_id}
          isSaved={isSaved} />, {
      size: " w-full m-4 md:w-[432px] overflow-hidden !rounded-[16px]",
      mode: "modal",
      header: false,
      roudedeCorners: true,
      handleClickOutside: false,
    });
  };


   const OpenRemoveModal = () => {
    openModal("My Modal Title", <RemoveConnection closeModal={closeModal}  connection_id={connection_id} post_id={post_id} />, {
      size: " w-full m-4 md:w-[432px] overflow-hidden !rounded-[16px]",
      mode: "modal",
      header: false,
      roudedeCorners: true,
      handleClickOutside: false,
    });
  };

    const OpenReportModal = () => {
    openModal("My Modal Title", <ReportPost closeModal={closeModal}  post_id={post_id}/>, {
      size: " w-full m-4 md:w-[605px] overflow-hidden !rounded-[16px]",
      mode: "modal",
      header: false,
      roudedeCorners: true,
      handleClickOutside: false,
    });
  };

  

  const menuItems = [];

  if (!community_post) {
    if (
      (connection_status === 2 ||
        connection_status === 0 ||
        connection_status === 1) &&
      cUser?._id !== author_id
    ) {
      menuItems.push({
        id: 2,
        icon: connection_status !== 2 ? ConnextIcon : ConnextIcon,
        label: connection_status !== 2 ? "Connect" : "Remove Connection",
        onClick: () => {
          handleConnectionAction(connection_status, connection_id);
          setMenuVisible(false);
        },
      });
    }
    if (cUser?._id !== author_id) {
      menuItems.push({
        id: 1,
        icon: isSaved ? unsaveIcon : saveIcon,
        label: isSaved ? "Unsave Post" : "Save Post",
        onClick: () => {
          OpenSaveModal(true);
          setMenuVisible(false);
        },
      });
    }

    if (cUser?._id !== author_id) {
      menuItems.push({
        id: 3,
        icon: reportIcon,
        label: "Report Post",
        onClick: () => {
          OpenReportModal();
          setMenuVisible(false);
        },
      });
    }
  }

  if (cUser?._id === author_id || (Community_Admin && community_post)) {
    menuItems.push(
      {
        id: 4,
        icon: deleteIcon,
        label: "Delete Post",
        onClick: () => {
          setDeletePost(true);
          setMenuVisible(false);
        },
      },
      {
        id: 5,
        icon: editIcon,
        label: "Edit Post",
        onClick: () => {
          setIsPost(true);
          setMenuVisible(false);
        },
      }
    );
  }

  const { pathname: currecntRoute } = useLocation();

  return (
    <>
      <div className="relative">
        <div
          ref={buttonRef}
          className="flex flex-col cursor-pointer px-2 rounded-md justify-center items-center"
          onClick={(e) => {
            e.stopPropagation();
            setMenuVisible(!isMenuVisible);
          }}
        >
          <div className="w-[3px] h-[3px] bg-[#3D3D3D] rounded-full"></div>
          <div className="w-[3px] h-[3px] bg-[#3D3D3D] rounded-full my-[2px]"></div>
          <div className="w-[3px] h-[3px] bg-[#3D3D3D] rounded-full"></div>
        </div>

        {isMenuVisible && (
          <div
            ref={dropdownRef}
            className={cx(
              "absolute right-0 mt-3 w-[162px] z-10 bg-white border shadow-lg rounded-lg overflow-hidden",
              {
                "w-[202px]": menuItems?.some(
                  (item) => item.label === "Remove Connection"
                ),
              }
            )}
          >
            {menuItems.map((item, index) => (
              <div key={item.id}>
                <div
                  className={cx(
                    "flex justify-start  items-center gap-2 px-2 py-2 hover:bg-gray-100 cursor-pointer",
                    {
                      hidden:
                        item?.label === "Connect" &&
                        (currecntRoute === "/connext-profile" ||
                          currecntRoute === "/connext-profile/" + author_id),
                    }
                  )}
                  onClick={item.onClick}
                >
                  <img
                    src={item.icon}
                    alt={item.label}
                    className="object-contain"
                  />
                  <button className="w-full text-left text-[14px] font-medium">
                    {item.label}
                  </button>
                </div>

                {/* Divider line between items except last */}
                {index !== menuItems.length - 1 && (
                  <hr className="border-t border-gray-200 " />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* {savePost && (
        <SavePostModel
          isOpen={savePost}
          onConfirm={() => {
            setSavePost(false);
          }}
          onCancel={() => setSavePost(false)}
          post_id={post_id}
          isSaved={isSaved}
        />
      )} */}
      {/* {raiseTicket && <RaiseTicket {...{ raiseTicket, setRaiseTicket }} />} */}

      {deletePost && (
        <DeletePostModal {...{ deletePost, setDeletePost, post_id }} />
      )}

      {isPost && (
        <CreatePost
          isOpen={isPost}
          onClose={() => setIsPost(false)}
          post_id={post_id}
          tags={tags}
        />
      )}

      {/* {reportPost && <ReportPost {...{ reportPost, setReportPost, post_id }} />} */}

      {/* {removeConnection && (
        <RemoveConnection
          {...{ removeConnection, setRemoveConnection, connection_id, post_id }}
        />
      )} */}



    </>
  );
};

export default DotsMenu;

const DeletePostModal = ({ deletePost, setDeletePost, post_id }) => {
  const dispatch = useDispatch();
  const handleDeletePost = async () => {
    if (!post_id) {
      console.error("Post ID is missing");
      return;
    }
    try {
      const response = await postApi.deletePost(post_id);
      dispatch(deleteAPost(post_id));
      setDeletePost(false); // Close modal after deletion
    } catch (error) {
      console.error("Failed to delete post:", error);
    }
  };

  return (
    <Modal isOpen={deletePost} maxWidth="432px" isCross={false}>
      <div className="text-center flex justify-center items-center flex-col p-3 md:p-6">
        <h2 className="text-[18px] font-bold">Delete Post</h2>
        <img
          src={deleteImg}
          alt="deleteImg"
          className="w-[80px] h-[80px] rounded-lg my-4"
        />
        <div className="text-[14px] text-[#525252] leading-[135%] mb-4">
          If you choose to Delete now, your Post will be permanently deleted
        </div>
      </div>
      <div className="w-full space-y-4 px-10 py-5">
        <CommonBtn onClick={handleDeletePost} label="Delete" />
        <CommonBtn
          onClick={() => setDeletePost(false)}
          label="Cancel"
          variant="secondary"
        />
      </div>
    </Modal>
  );
};

// const RemoveConnection = ({
//   removeConnection,
//   setRemoveConnection,
//   connection_id,
//   post_id,
// }) => {
//   const showToast = useToast();
//   const dispatch = useDispatch();
//   const handleAction = async () => {
//     const res = await connectionReject(connection_id);
//     if (res?.status) {
//       showToast("Connection has been Removed", "success");
//       dispatch(
//         updatePostkey({ postId: post_id, key: "connection_status", value: 0 })
//       );
//       setRemoveConnection(false);
//     }
//   };

//   return (
//     <Modal isOpen={removeConnection} maxWidth="432px" isCross={false}>
//       <div className="text-center flex justify-center items-center flex-col p-3 md:p-6">
//         {/* <h2 className="text-[18px] font-bold">Delete Post</h2> */}
//         <img
//           src={removeConnectionimg}
//           alt="removeConnection"
//           className="w-[80px] h-[80px] rounded-lg my-4"
//         />
//         <div className="text-[24px] font-bold text-[#141414]  leading-[135%] mb-4">
//           Are you sure you want to remove connection?
//         </div>
//       </div>
//       <div className="w-full space-y-4 px-10 py-5 bg-[#F7F7FB]">
//         <CommonBtn onClick={() => handleAction(false)} label="Remove" />
//         <CommonBtn
//           onClick={() => setRemoveConnection(false)}
//           label="Cancel"
//           variant="secondary"
//         />
//       </div>
//     </Modal>
//   );
// };


// const SavePostModel = ({ isOpen, onConfirm, onCancel, isSaved, post_id }) => {
//   const dispatch = useDispatch();
//   const showToast = useToast();
//   const [loading, setLoading] = useState(false);
//   const handleSavePost = async () => {
//     try {
//       setLoading(true);
//       const response = await postApi.toggleSavePostApi(post_id, isSaved);
//       dispatch(
//         updatePostkey({
//           postId: post_id,
//           key: "isSaved",
//           value: !isSaved,
//         })
//       );
//       onConfirm();
//       setLoading(false);
//     } catch (error) {
//       setLoading(false);
//       showToast("Something Went Wrong ! Please check your network");
//       console.error("Failed to save post:", error);
//     }
//   };
//   return (
//     <Modal isOpen={isOpen} maxWidth="432px" isCross={false}>
//       <div className="text-center flex justify-center items-center flex-col p-3 md:p-6">
//         <img
//           src={cancelNoteImg}
//           alt="cancelNoteImg"
//           className="w-[80px] h-[80px] rounded-lg mb-4"
//         />
//         <div className="text-[16px] md:text-[18px] lg:text-[24px] font-bold leading-[135%] mb-4">
//           Are you sure you want to {isSaved ? "Unsave" : "Save"} the post?
//         </div>
//       </div>
//       <div className="w-full space-y-4 bg-[#F7F7FB] px-10 py-5">
//         <CommonBtn
//           onClick={() => {
//             handleSavePost();
//           }}
//           label={isSaved ? "Unsave Post" : "Save Post"}
//           loading={loading}
//         />
//         <CommonBtn onClick={onCancel} label="Cancel" variant="secondary" />
//       </div>
//     </Modal>
//   );
// };