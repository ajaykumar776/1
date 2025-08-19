import React, { useState, useEffect } from "react";
import cx from "classnames";
import ProfileCard from "./ProfileCard";
import {
  getSentConnectionRequests,
  receivedConnectionRequest,
} from "services/connextApi";
import notYet from "../../assets/images/notYet.svg";


const RequestTab = ({ proficorn = false }) => {
  const [activeRequestTab, setActiveRequestTab] = useState(0);
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  const [receivedPage, setReceivedPage] = useState(1);
  const [sentPage, setSentPage] = useState(1);

  const [receivedHasMore, setReceivedHasMore] = useState(true);
  const [sentHasMore, setSentHasMore] = useState(true);

  const limit = 10;

  const fetchReceivedRequests = async (page = 1) => {
    try {
      setLoading(true);
      const response = await receivedConnectionRequest({ page, isProficorn : proficorn });
      if (response.status) {
        const users = response?.response?.users || [];
        if (page === 1) {
          setReceivedRequests(users);
        } else {
          setReceivedRequests((prev) => [...prev, ...users]);
        }
        setReceivedHasMore(users.length === limit);
      }
    } catch (error) {
      console.error("Error fetching received requests", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSentRequests = async (page = 1) => {
    try {
      setLoading(true);
      const response = await getSentConnectionRequests({ page, isProficorn : proficorn });
      if (response.status) {
        const users = response?.response?.users || [];
        if (page === 1) {
          setSentRequests(users);
        } else {
          setSentRequests((prev) => [...prev, ...users]);
        }
        setSentHasMore(users.length === limit);
      }
    } catch (error) {
      console.error("Error fetching sent requests", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeRequestTab === 0 && receivedRequests.length === 0) {
      fetchReceivedRequests(1);
    }
    if (activeRequestTab === 1 && sentRequests.length === 0) {
      fetchSentRequests(1);
    }
  }, [activeRequestTab]);

  const handleLoadMore = () => {
    if (activeRequestTab === 0 && receivedHasMore) {
      const nextPage = receivedPage + 1;
      setReceivedPage(nextPage);
      fetchReceivedRequests(nextPage);
    }
    if (activeRequestTab === 1 && sentHasMore) {
      const nextPage = sentPage + 1;
      setSentPage(nextPage);
      fetchSentRequests(nextPage);
    }
  };

  const removeFromReceived = (id) => {
    setReceivedRequests((prev) => prev.filter((user) => user.id !== id));
  };

  const removeFromSent = (id) => {
    setSentRequests((prev) => prev.filter((user) => user.id !== id));
  };

  const isReceivedActive = activeRequestTab === 0;
  const displayData = isReceivedActive ? receivedRequests : sentRequests;
  const hasMore = isReceivedActive ? receivedHasMore : sentHasMore;

  const tabs = ["Received", "Sent"];

  const RequestCardSkeleton = () => (
    <div className="space-y-3 mt-4">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="bg-gray-100 rounded-lg p-4 animate-pulse flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-gray-300 rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-3/4" />
            <div className="h-3 bg-gray-200 rounded w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );

  const LoadMoreButton = () => {
    if (!hasMore) return null;
    return (
      <div className="text-center mt-4">
        <button
          onClick={handleLoadMore}
          disabled={loading}
          className={cx(
            "py-2 px-4 rounded-full border transition",
            {
              "border-[#141414] hover:bg-[#141414] hover:text-white": !loading,
              "border-[#999] text-[#999] cursor-not-allowed": loading,
            }
          )}
        >
          {loading ? "Loading..." : "Load More"}
        </button>
      </div>
    );
  };

  return (
    <div>
      <div className="rounded-[16px] w-full flex justify-start items-center">
        {tabs.map((title, i) => (
          <div
            key={i}
            onClick={() => setActiveRequestTab(i)}
            className={cx(
              "py-2 px-4 cursor-pointer text-[#B9B9B9] text-[16px]",
              {
                "!text-[#141414] font-bold border-b-2 border-[#F7CB57]":
                  activeRequestTab === i,
              }
            )}
          >
            {title}
          </div>
        ))}
      </div>

      <div className="mt-4 p-4">
        {loading && displayData.length === 0 ? (
          <RequestCardSkeleton />
        ) : displayData.length > 0 ? (
          <>
            {displayData.map((request, i) => (
              <ProfileCard
                key={i}
                profile={request}
                requestType={!isReceivedActive ? "received" : "sent"}
                onRemove={() =>
                  isReceivedActive
                    ? removeFromReceived(request.id)
                    : removeFromSent(request.id)
                }
                isProficorn={proficorn}
              />
            ))}
            <LoadMoreButton />
          </>
        ) : (
          <div className="py-10 text-center">
          <img src={notYet} alt="notYet" className="mx-auto mb-4" />
          <p className="text-[#141414] text-[18px] font-medium leading-[100%] my-2">
            You currently have no connection requests.  
          </p>
          <p className="text-[#525252] text-[15px] font-medium leading-[100%]">
            Please add connections to grow your network.
          </p>
        </div>
        )}
      </div>
    </div>
  );
};

export default RequestTab;
