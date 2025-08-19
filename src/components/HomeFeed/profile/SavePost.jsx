// components/SavePost.js

import React, { useEffect, useState } from "react";
import nosavedPost from "assets/images/onSavedPost.svg";
import TextPost from "../dataFeeds/TextPost";
import { TextPostSkeleton } from "../../layout/LayoutSkeletons";
import { postApi } from "services/post_api";
import { setPosts } from "@feature/slice/postSlice";
import { useDispatch, useSelector } from "react-redux";

const SavePost = () => {
  const [loading, setLoading] = useState(true);
  const [savedPosts, setSavedPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const LIMIT = 10;
  const dispatch = useDispatch();

  const posts = useSelector((state) => state.posts.posts);

  const handleLoadMore = () => {
    if (hasMore && !loading) {
      setCurrentPage((prevPage) => prevPage + 1);
    }
  };

  const fetchSavedPosts = async () => {
    setLoading(true);
    try {
      const res = await postApi.getAllPosts(currentPage, LIMIT, "", true);
      const newPosts = res?.response?.posts || [];

      const updatedPosts =
        currentPage === 1 ? newPosts : [...savedPosts, ...newPosts];
      setSavedPosts(updatedPosts);
      dispatch(setPosts(updatedPosts));

      // setSavedPosts((prevPosts) => {
      //   if (currentPage === 1) {
      //     return newPosts;
      //   }
      //   return [...prevPosts, ...newPosts];
      // });
      const totalPages = Math.ceil(res?.response?.totalCount / LIMIT);
      setHasMore(currentPage < totalPages);
      // setHasMore(newPosts.length === postsPerPage);
    } catch (error) {
      console.error("Failed to fetch saved posts:", error);
      if (currentPage === 1) {
        setSavedPosts([]);
      }
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSavedPosts();
  }, [currentPage]);

  return (
    <>
      {currentPage === 1 && loading && (
        <div className="smooth-scroll space-y-4">
          <TextPostSkeleton />
          <TextPostSkeleton />
          <TextPostSkeleton />
        </div>
      )}
      {posts?.length > 0 && (
        <div className="smooth-scroll space-y-4">
          {posts?.map(
            (post) =>
              post.isSaved && (
                <TextPost
                  key={"pr-" + (post._id || Math.random())}
                  postData={post}
                />
              )
          )}
          {hasMore && (
            <div className="flex justify-center mt-6">
              <button
                onClick={handleLoadMore}
                disabled={loading}
                className={`text-[14px] font-semibold leading-[16px] py-2 px-4 rounded-lg ${
                  loading
                    ? "text-[#A3A3A3] cursor-not-allowed opacity-70"
                    : "text-blue-600 hover:text-blue-800"
                }`}
              >
                {loading ? "Loading..." : "Load More"}
              </button>
            </div>
          )}
        </div>
      )}
      {posts?.length === 0 && (
        <div className="flex flex-col justify-center space-y-3 items-center max-w-[260px] mx-auto h-[50vh]">
          <img src={nosavedPost} alt="No Saved Posts" />
          <h2 className="text-[#656259] text-[14px] font-semibold">
            No Saved Posts Yet!
          </h2>
          <p className="text-[#666666] text-[12px] font-normal leading-[16px]">
            Once you save a post, you’ll see them here
          </p>
        </div>
      )}
    </>
  );
};

export default SavePost;
