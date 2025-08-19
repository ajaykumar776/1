import React, { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import TextPost from "../dataFeeds/TextPost";
import { TextPostSkeleton } from "../../layout/LayoutSkeletons";
import nosavedPost from "assets/images/onSavedPost.svg";
import { setPosts } from "@feature/slice/postSlice";
import { getUserPosts } from "services/user_api";
import ViewMoreOnVisible from "components/shared/ViewMoreOnVisible"; // ⬅️ same as HomePage

const MyPost = () => {
  const LIMIT = 10;
  const dispatch = useDispatch();

  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);

  const posts = useSelector((state) => state.posts.posts);

  const [feedData, setFeedData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadingRef = useRef(false);

  const fetchMyPosts = async (id, pageNumber) => {
    if (loadingRef.current) return;
    try {
      loadingRef.current = true;
      setLoading(true);
      const res = await getUserPosts(id, pageNumber, LIMIT);
      const newPosts = res?.response?.posts || [];

      const updatedPosts = pageNumber === 1 ? newPosts : [...feedData, ...newPosts];
      setFeedData(updatedPosts);
      dispatch(setPosts(updatedPosts));

      const totalPages = Math.ceil(res?.response?.totalCount / LIMIT);
      setHasMore(pageNumber < totalPages);
    } catch (err) {
      console.error("Error fetching posts:", err);
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  };

  useEffect(() => {
    if (c_user?._id) {
      setPage(1);
      fetchMyPosts(c_user._id, 1);
    }
  }, [c_user]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchMyPosts(c_user._id, nextPage);
  };

  return (
    <>
      {loading && page === 1 ? (
        <div className="space-y-4">
          <TextPostSkeleton />
          <TextPostSkeleton />
        </div>
      ) : posts.length > 0 ? (
        <div className="space-y-4">
          {posts.map((post) => (
            <TextPost key={post._id} postData={post} viewProfile={false} />
          ))}

          {/* 👇 Infinite Scroll Trigger */}
          {hasMore && !loading && (
            <ViewMoreOnVisible callBack={handleLoadMore} threshold={0.1} />
          )}

          {/* 🎉 End Message */}
          {!hasMore && (
            <div className="text-center text-sm text-gray-500 py-4">
              You’re all caught up 🎉
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col justify-center space-y-3 items-center max-w-[260px] mx-auto h-[50vh]">
          <img src={nosavedPost} alt="No Posts" />
          <h2 className="text-[#656259] text-[14px] font-semibold">
            No My Posts Yet!
          </h2>
          <p className="text-[#666666] text-[12px] font-normal leading-[16px] text-center">
            Once you create a post, you’ll see them here.
          </p>
        </div>
      )}
    </>
  );
};

export default MyPost;
