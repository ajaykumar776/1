// src/components/ProtectedRoute.js
import HomeWebLayout from "components/HomeFeed/HomeWedLayout";
import {
  eventDataUpdated,
  getMyProfile,
  setProfileCalled,
} from "@feature/slice/appSlice";
import React, { memo, useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { socket } from "utils/sockets/socket";
import Boarding from "components/onBoarding/Boarding";
import Termsandconditions from "components/shared/TermAndCondition";
import NoInternet from "components/shared/ NoInternet";
import useOnlineStatus from "hooks/useOnlineStatus";
import Cookies from "js-cookie";
import { fetchMyPrograms, fetchMyResources } from "@feature/slice/growthSlice";
import { fetchNotifications } from "@feature/slice/notificationSlice";

import zipy from "zipyai";

import {
  addAPost,
  deleteAPost,
  updatePostkey,
} from "@feature/slice/postSlice";
// import { socket } from "utils/sockets/socket";
import {  DASHBOARD_EVENTS, POST_EVENT } from "utils/sockets/event";
// import StreakPopup, { WelcomeBackPopup } from "components/shared/StreakPopup";

const ProtectedRoute = memo(({ children, isZoom = false }) => {
  const isOnline = useOnlineStatus();

  const token = useSelector((state) => state.app.token);
  const navigate = useNavigate();
  const location = useLocation();
  const { auth } = useSelector((state) => state.app);
  const localUserId = localStorage.getItem("userId");
  const userId = localUserId ?? auth?.user?._id;
  const userEmail = auth?.user?.email;

  const [blurState, setBlurState] = useState(null);

  // const setProgramType = localUserId ?? auth?.user?

  // console.log(auth?.user?.bubble_ref_data?.current_main_program, "auth user ");
  // console.log(auth?.user?.bubble_ref_data?.['PACE Status'], "auth user program type name");

  // First time user is redirected to event page
  // useEffect(() => {
  //   if (userName === "Sivakolundhu") {
  //     // Only redirect if NOT already on /event/mba
  //     if (!location.pathname.startsWith("/event/mba")) {
  //       navigate("/event");
  //     }
  //   }
  // }, [userName]);

  useEffect(() => {
    const currentProgram = auth?.user?.bubble_ref_data?.current_main_program;
    const status = auth?.user?.bubble_ref_data?.["PACE Status"];
    const isSecondaryPerson = auth?.user?.bubble_ref_data?.['isSecondaryPerson'] || auth?.user?.isSecondaryUser;
    if(auth?.user?.bubble_ref_data  || auth?.user?.isSecondaryUser ){
      if(isSecondaryPerson){
        setBlurState(true);
        if (!location.pathname.startsWith("/growth")) {
          navigate("/growth");
        }
      }else if(currentProgram === "PACE" && status === "ongoing") {
        setBlurState(true);
        if (!location.pathname.startsWith("/event/mba")) {
          navigate("/event");
        }
      } else {
        setBlurState(false);
      }
    }
  }, [
    auth?.user?.bubble_ref_data?.current_main_program,
    auth?.user?.bubble_ref_data?.["PACE Status"],
    auth?.user?.bubble_ref_data?.['isSecondaryPerson'] || auth?.user?.isSecondaryUser
  ]);

  const dispatch = useDispatch();
  const apiCalledRef = useRef(false);

  useEffect(() => {
    if (isOnline) {
      if (!apiCalledRef.current && token && !userId) {
        apiCalledRef.current = true;
        dispatch(getMyProfile())
          .unwrap()
          .then((r) => {
            dispatch(fetchMyPrograms());
            dispatch(fetchMyResources());
            dispatch(fetchNotifications({ page: 1, limit: 10 }));
          })
          .catch((error) => {
            // Cookies.remove("ql_token"); // Remove token from cookies
            navigate("/"); // Redirect to login on error
          });

      }
    }
  }, [dispatch, userId, navigate, isOnline]);

  const registerUser = () => {
    if (token) {
      socket.emit("registerUser", userId);
    }
  };

  useEffect(() => {
    if (isOnline) {
      if (!token) {
        navigate("/"); // Redirect to login if no token
        // console.log("IIIII AM GOING TO NAVIGATE>>>> TO /  2")
        // window.location.href = '/?error=Unauthorized'
        return;
      } else {
        if (userId) {
          registerUser();
          if (process.env.REACT_APP_ENVIRONMENT === "PRODUCTION") {
            zipy.init("bd255d9d");
            zipy.identify(
              auth.user?.full_name || auth.user?.fname + " " + auth.user.lname,
              {
                customerName:
                  auth.user?.full_name ||
                  auth.user?.fname + " " + auth.user.lname,
                id: auth.user?._id,
                programType: auth.user?.program_type_name,
              }
            );
            // console.log((auth.user?.full_name || (auth.user?.fname + " " + auth.user.lname) ), {
            //   "customerName" : (auth.user?.full_name || (auth.user?.fname + " " + auth.user.lname) ),
            //   "id" : auth.user?._id,
            //   "programType" : auth.user?.program_type_name
            // })
          }

          socket.on("connect", () => {
            registerUser();
          });
          socket.on("disconnect", () => {});
          socket.on("reconnect", () => {
            registerUser();
          });

          return () => {
            socket.off("connect");
            socket.off("disconnect");
            socket.off("reconnect");
          };
        }
      }
    }
  }, [token, navigate, userId, isOnline]);

  useEffect(() => {
    const handleNewPost = (incomingNewPost) => {
      dispatch(addAPost(incomingNewPost?.post));
    };

    const handleUpdatePost = (incomingUpdatePost) => {
      const payload = {
        postId: incomingUpdatePost?.post?._id,
        key: incomingUpdatePost?.content,
        value: incomingUpdatePost?.post?.content,
      };
      dispatch(updatePostkey(payload));
    };

    const handleLikeOnPost = (incomingNewLikeOnPost) => {
      const payload = {
        postId: incomingNewLikeOnPost?.post?._id,
        key: "likeCount",
        value: incomingNewLikeOnPost?.post?.likeCount,
      };

      dispatch(updatePostkey(payload));

      const payload2 = {
        postId: incomingNewLikeOnPost?.post?._id,
        key: "likes",
        value: incomingNewLikeOnPost?.post?.likes,
      };

      dispatch(updatePostkey(payload2));
    };

    const handleRemoveLikefromPost = (params) => {
      const { post } = params;
      const payload = {
        postId: post?._id,
        key: "likeCount",
        value: post?.likeCount,
      };
      dispatch(updatePostkey(payload));
      const payload2 = {
        postId: post?._id,
        key: "likes",
        value: post?.likes,
      };
      dispatch(updatePostkey(payload2));
    };

    const handleNewComment = (incomingNewComment) => {
      const { post } = incomingNewComment;

      const payload = {
        postId: post?._id,
        key: "commentCount",
        value: post?.commentCount,
      };
      dispatch(updatePostkey(payload));
    };

    const handlePollUpdate = (incomingPollUpdate) => {
      const { post } = incomingPollUpdate;
      const payload = {
        postId: post?._id,
        key: "poll",
        value: post?.poll,
      };
      dispatch(updatePostkey(payload));
    };

    const handleDeletePost = (incomingDeletePost) => {
      const { post_id } = incomingDeletePost;
      dispatch(deleteAPost(post_id));
    };

    const handleEventUpdate = (newData) => {
      console.log(newData, " event updated");
      if (newData.event_updated) {
        dispatch(eventDataUpdated());
        dispatch(setProfileCalled(false));
        dispatch(getMyProfile());
      }
    };
    const handleNewMessage = (msg) => {
      console.log("New msg", msg);
    };

    socket.on(POST_EVENT.NEW_POST, handleNewPost);
    socket.on(POST_EVENT.NEW_LIKE, handleLikeOnPost);
    socket.on(POST_EVENT.REMOVE_LIKE, handleRemoveLikefromPost);
    socket.on(POST_EVENT.POST_DELETED, handleDeletePost);
    socket.on(POST_EVENT.NEW_COMMENT, handleNewComment);
    socket.on(POST_EVENT.REMOVE_COMMENT, handleNewComment);
    socket.on(POST_EVENT.POLL_UPDATE, handlePollUpdate);
    socket.on(POST_EVENT.UPDATE_POST, handleUpdatePost);
    socket.on(DASHBOARD_EVENTS.EVENT_UPDATE, handleEventUpdate);

    return () => {
      socket.off(POST_EVENT.NEW_POST, handleNewPost);
      socket.off(POST_EVENT.NEW_LIKE, handleLikeOnPost);
      socket.off(POST_EVENT.REMOVE_LIKE, handleRemoveLikefromPost);
      socket.off(POST_EVENT.POST_DELETED, handleDeletePost);
      socket.off(POST_EVENT.NEW_COMMENT, handleNewComment);
      socket.off(POST_EVENT.REMOVE_COMMENT, handleNewComment);
      socket.off(POST_EVENT.POLL_UPDATE, handlePollUpdate);
      socket.off(POST_EVENT.UPDATE_POST, handleUpdatePost);
      socket.off(DASHBOARD_EVENTS.EVENT_UPDATE, handleEventUpdate);
    };
  }, []);

    // const handleStreakModal = () => {
    //   openModal("My Modal Title", <WelcomeBackPopup closeModal={closeModal}/>, {
    //     size: "w-[431px]",
    //     mode: "modal",
    //     header: false,
    //     handleClickOutside: false,
    //   });
    // };

  return isZoom ? (
    <>{children}</>
  ) : (
    <>
      {blurState ? (
        <HomeWebLayout blur={blurState}>{children}</HomeWebLayout>
      ) : (
        <HomeWebLayout>
          {!isOnline ? (
            <NoInternet />
          ) : auth?.on_boarding && !userEmail?.includes("quantumleap.co.in") ? (
            <Boarding />
          ) : !auth?.terms_accepted && userId ? (
            <Termsandconditions />
          ) : (
            children
          )}
        </HomeWebLayout>
      )}
    </>
  );
});

export default ProtectedRoute;
