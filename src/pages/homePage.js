import React, { useEffect, useState, useRef } from "react";
import YourPost from "../components/HomeFeed/dataFeeds/YourPost";
import TextPost from "../components/HomeFeed/dataFeeds/TextPost";
import PaceSession from "../components/HomeFeed/upComingAdds/PaceSession";
import GrowthAd from "../components/HomeFeed/upComingAdds/GrowthAd";
import YourLevel from "components/HomeFeed/dataFeeds/YourLevel";
import TermsandConditions from "components/shared/TermAndCondition";
import ViewMoreOnVisible from "components/shared/ViewMoreOnVisible";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, setPage } from "@feature/slice/postSlice";
import { useModal } from "hooks/Modal";
import Suggestions from "components/connext/Suggestions";
import { receivedConnectionRequest } from "services/connextApi";
import Requests from "components/connext/Requests";

import OLiProgramCard from "components/HomeFeed/upComingAdds/OLiProgramCard";
import BMAProgramCard from "components/HomeFeed/upComingAdds/BMAProgramCard";
import MMPProgramCard from "components/HomeFeed/upComingAdds/MMPProgramCard";
import BazzarServiceCard from "components/HomeFeed/upComingAdds/BazzarServiceCard";
import TppProgramCard, { PMPProgramCard } from "components/HomeFeed/upComingAdds/TppProgramCard";
import MMAProgramCard from "components/HomeFeed/upComingAdds/MMAProgramCard";
import ProficornHomeBanner from "components/proficorn/ProficornHomeBanner";

const HomePage = () => {
  const dispatch = useDispatch();
  const isMounted = useRef(false);
  const [showVisibleButton, setShowVisibleButton] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const loadingRef = useRef(false); // Add this to track loading state across renders

  const { pageconfig } = useSelector((state) => state.posts);
  const postData = useSelector((state) => state.posts.posts);
  const [showPaceEvents, setShowPaceEvents] = useState([]);

  const {
    auth: { EventAccess: eventAccess },
  } = useSelector((state) => state.app);

  const handleViewMore = async () => {
    if (
      loadingRef.current ||
      !pageconfig?.page ||
      !pageconfig?.totalPages ||
      pageconfig.page >= pageconfig.totalPages
    ) {
      return;
    }

    try {
      loadingRef.current = true;
      setIsLoading(true);
      dispatch(setPage(pageconfig.page + 1));
      await dispatch(fetchPosts()).unwrap();
    } catch (error) {
      console.error("Error loading more posts:", error);
    } finally {
      setIsLoading(false);
      loadingRef.current = false;
    }
  };

  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      const initialLoad = async () => {
        try {
          setIsLoading(true);
          dispatch(setPage(1));
          await dispatch(fetchPosts()).unwrap();
        } finally {
          setIsLoading(false);
          setTimeout(() => setShowVisibleButton(true), 500);
        }
      };
      initialLoad();
    }
  }, [dispatch]);

  const { openModal } = useModal();
  const handleOpenModal = () => {
    openModal("My Modal Title", <TermsandConditions />, {
      size: "w-[431px]",
      mode: "modal",
      header: false,
      handleClickOutside: false,
    });
  };

  const [receivedRequest, setReceivedRequest] = useState([]);
  const fetchReceivedRequests = async () => {
    setIsLoading(true);
    try {
      const response = await receivedConnectionRequest({ isRandom: true });
      if (response.status) {
        setReceivedRequest(response?.response.users.slice(0, 5));
      }
    } catch (error) {
      console.error("Failed to fetch received requests:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReceivedRequests();
    // const fetchEventsAndUpdateLinks = async () => {
    //   try {
    //     const { response } = await getAllEvents({});
    //     const paceEvents = response?.events?.filter(
    //       (event) => event.eventType === "PACE"
    //     );
    //     setShowPaceEvents(paceEvents || []); // ✅ default to empty array
    //   } catch (error) {
    //     console.error("Failed to fetch events", error);
    //   }
    // };

    // fetchEventsAndUpdateLinks();
  }, []);

  return (
    <>
    <ProficornHomeBanner
      messagePrefix="Your much awaited event,"
      highlight="Proficorn 2025"
      messageSuffix="is here"
      ctaLabel="View My Ticket"
      ctaHref="/profile#event-registrations"
      size="md"
    />
    <div
      id="PostsMainContent"
      className="flex gap-x-3 relative xl:gap-x-6 justify-center w-full font-inter h-[92vh] max-w-[1220px] mx-auto p-3 overflow-y-auto scrollbar-hide scroll-smooth overflow-anchor-none"
    >
      <div className="w-full max-w-[672px] space-y-4 mt-2">
        <YourPost />
        <div className="smooth-scroll space-y-4">
          {postData?.map((post, index) => (
            <React.Fragment key={post._id}>
              <div className="animate-fadeIn">
                <TextPost key={"pr-" + post._id} postData={post} />
              </div>
              {/* Insert card only after 4th, 8th, and 12th posts */}
              {[3, 7, 11]?.includes?.(index) && <BazzarServiceCard />}
            </React.Fragment>
          ))}
        </div>

        {!isLoading &&
          showVisibleButton &&
          pageconfig?.page < pageconfig?.totalPages && (
            <ViewMoreOnVisible callBack={handleViewMore} threshold={0.1} />
          )}

        {/* All caught up message */}
        {pageconfig?.page >= pageconfig?.totalPages && (
          <div className="text-center text-sm text-gray-500 py-4">
            {pageconfig?.page === pageconfig?.totalPages
              ? "You're all caught up 🎉"
              : "Loading..."}
          </div>
        )}
      </div>

      <div className="hidden xl:block w-full lg:w-[460px] sticky top-3 h-[87vh] space-y-3 smooth-scroll overflow-y-auto custom-scrollbar pb-4">
        <YourLevel />

        {!isLoading && showPaceEvents.length > 0 && <PaceSession />}
        {eventAccess.includes('TPP') && <TppProgramCard />}
        {eventAccess.includes("MMA") && <MMAProgramCard />}
        {eventAccess.includes('MMP') && <MMPProgramCard />}
        {eventAccess.includes('OLI') && <OLiProgramCard />}
        {eventAccess.includes('BMA') && <BMAProgramCard />}
        {eventAccess.includes('PACE') && <PaceSession />}
        {eventAccess.includes('PMP') && <PMPProgramCard />}


        {/* <Context /> */}
        <GrowthAd />

        {receivedRequest.length > 0 ? (
          <Requests receivedConnectionRequest={receivedRequest} />
        ) : (
          <Suggestions data={[]} coming_from="home" />
        )}
      </div>
    </div>
    </>
  );
};

export default HomePage;
