import React, { useEffect, useState } from "react";
import cx from "classnames";
import { getAllServices } from "services/bazaarApi";
import { getUserPosts, getUserProfile } from "services/user_api";
import { useToast } from "components/shared/ToastManager";

// Assets
import fristPostImg from "assets/images/fristPostImg.svg";


// Components
import Details from "./Details";
import TextPost from "components/HomeFeed/dataFeeds/TextPost";
import DownArrow from "assets/IconComponents/DownArrow";
import TimeAgo from "components/shared/TimeAgo";
import { useNavigate } from "react-router-dom";
import BookAppointment from "components/bazaar/seller/BookAppointment";
import UpgradeConnect from "./UpgradeConnect";
import { setPosts } from "@feature/slice/postSlice";
import { useDispatch, useSelector } from "react-redux";
import { imageList } from "components/HomeFeed/dataFeeds/CreatePost";
import VideoPost from "components/HomeFeed/dataFeeds/VideoPost";

const bg_MBA = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/bg_MBA.png";
const bg_GAP = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/bg_GAP.png";
const bg_PACE = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/bg_PACE.png";
const bg_BSW = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/bg_BSW.png";
const noFeed = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/noFeed.svg";
const nobazzar = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/icons/noBazzar.svg";

const ConProfile = ({ userId }) => {
  const [profile, setProfile] = useState(null);
  const [services, setServices] = useState([]);
  const [activeOn, setActiveOn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isAppoinmentForm, setisAppoinmentForm] = useState(false);
  const [FormType, setFormType] = useState("Book Appointment");
  const [upGradeUp, setupGradeUp] = useState(false);
  const showToast = useToast();

  const [feedData, setFeedData] = useState([]);
  const [hasMoreFeed, setHasMoreFeed] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const LIMIT = 5;
  const navigate = useNavigate();

  const postData = useSelector((state) => state.posts.posts);
  const dispatch = useDispatch();

  useEffect(() => {
    if (profile) {
      fetchServices(profile._id, 1);
      fetchFeed(profile._id, 1);
    }
     const element = document.getElementById("pageScroll");
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
  }, [profile]);

  // you can do line 62 like this inside setFeedData
  
  // const fetchFeed = async (id, page) => {
  //   try {
  //     const res = await getUserPosts(id, page, LIMIT); // ✅ now this works
  //     const newPosts = res?.response?.posts || [];
  //     setFeedData((prev) => {
  //       let TNewPosts = page === 1 ? newPosts : [...prev, ...newPosts];
  //       dispatch(setPosts(TNewPosts));
  //       return TNewPosts;
  //     });
  //     const totalPages = Math.ceil(res?.response?.totalCount / LIMIT);
  //     setHasMoreFeed(page < totalPages);
  //   } catch (err) {
  //     console.error("Error fetching feed:", err);
  //   }
  // };

  const fetchFeed = async (id, page) => {
  try {
    const res = await getUserPosts(id, page, LIMIT);
    const newPosts = res?.response?.posts || [];

    const updatedPosts = page === 1 ? newPosts : [...feedData, ...newPosts];
    setFeedData(updatedPosts);
    dispatch(setPosts(updatedPosts));

    const totalPages = Math.ceil(res?.response?.totalCount / LIMIT);
    setHasMoreFeed(page < totalPages);
  } catch (err) {
    console.error("Error fetching feed:", err);
  }
};


  const loadMoreFeed = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchFeed(profile._id, nextPage);
  };

  const getBackgroundImage = (type) => {
    switch (type?.toUpperCase()) {
      case "MBA":
        return bg_MBA;
      case "GAP":
        return bg_GAP;
      case "PACE":
        return bg_PACE;
      case "BSW":
        return bg_BSW;
      default:
        return "";
    }
  };

  const getOtherProfile = async (userId) => {
    try {
      setLoading(true);
      const response = await getUserProfile(userId);
      if (response?.status) {
        setProfile(response?.response?.profile);
      } else {
        showToast(response?.message || "Error fetching profile", "error");
      }
    } catch (err) {
      showToast(err.message || "Failed to fetch profile", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      getOtherProfile(userId);

     
      
    }
  }, [userId]);

  const fetchServices = async (id, page) => {
    try {
      const params = { created_by: id, type: "buyer", page, limit: LIMIT };
      const res = await getAllServices(params);
      const newServices = res?.data || [];

      setServices((prev) =>
        page === 1 ? newServices : [...prev, ...newServices]
      );
    } catch (err) {
      console.error("Error fetching services:", err);
    }
  };

  if (loading) return(
      <div className="max-w-[1220px] mx-auto  w-full  grid grid-cols-2 gap-4 p-4">
      <div className="w-full h-[200px] col-span-2 bg-gray-200 animate-pulse  rounded-lg" />
      <div className="w-full h-[200px] bg-gray-200  animate-pulse rounded-lg" />
      <div className="w-full h-[200px] bg-gray-200 animate-pulse  rounded-lg" />
      <div className="w-full h-[150px] col-span-2 bg-gray-200 animate-pulse  rounded-lg" />
      <div className="w-full h-[200px] bg-gray-200  animate-pulse rounded-lg" />
      <div className="w-full h-[200px] bg-gray-200 animate-pulse  rounded-lg" />
    </div>
  )

  if (!profile)
    return <p className="text-center mt-10">No Profile Data Available</p>;

  const user_type = profile?.program_type?.type?.toUpperCase() || "N/A";

  const veiwData = {
    userId: profile._id,
    name: `${profile.fname} ${profile.lname}`,
    profile_url: profile.profile_url,
    companyName: profile.company_details?.[0]?.name || "N/A",
    LocationArea: profile.company_details?.[0]?.location_obj?.city || "N/A",
    GST: true,
    industry: profile.company_details?.[0]?.industry || "N/A",
    subIndustry: profile.company_details?.[0]?.subindustry?.join(", ") || "N/A",
    businessType: profile.company_details?.[0]?.business_type || "N/A",
    website: profile.company_details?.[0]?.website_link || "N/A",
    companyDescription: [profile.company_details?.[0]?.about || "N/A"],
    user_type: profile.user_type || "N/A",
    program_type: profile.program_type || {},
    connection_status: profile.connection_status || 0,
    connection_type: profile.connection_type || 0,
    upgrade: profile.upgrade || 0,
    connection_id: profile.connection_id || 0,
    fname: profile.fname || "N/A",
    lname: profile.lname || "",
  };

  return (
    <div id="pageScroll" className="h-full w-full relative  overflow-hidden max-w-[1200px] mx-auto min-h-[90vh]">
      {/* Background */}
      <div className="absolute w-full">
        <img
          src={getBackgroundImage(user_type)}
          alt="background"
          className="object-contain"
          loading="lazy"
        />
      </div>

      {/* Main */}
      <div className="relative z-10 md:m-4 p-4">
        <Details
          veiwData={veiwData}
          user_type={user_type}
          refreshProfile={() => getOtherProfile(userId)}
          setActiveOn={setActiveOn}
          activeOn={activeOn}
          isAppoinmentForm={isAppoinmentForm}
          setisAppoinmentForm={setisAppoinmentForm}
          setupGradeUp={setupGradeUp}
          isProficorn={profile?.isProficorn}
        />

        <div
          className={cx("mt-6 grid md:grid-cols-2 gap-5", {
            "grid-cols-2": user_type !== "MBA",
            hidden: activeOn === true,
          })}
        >
          {/* Services */}

          {user_type === "MBA" && (
            <div className="bg-white rounded-[27px] overflow-hidden border border-gray-300 relative">
              <div
                className="py-4 px-5 text-white bg-cover text-left"
                style={{ backgroundImage: `url(${fristPostImg})` }}
              >
                <span className="text-lg  font-medium">Services on Bazaar</span>
              </div>
              <div className="p-4  h-[310px] ">
                {services?.length > 0 ? (
                  <div className="grid grid-cols-2 gap-5 h-full">
                    {services?.slice(0, 2).map((card, index) => {
                      const validBanner = card.images?.find((img) => img);
                      const isSingleCard = services.length === 1;
                      return (
                        <div
                          key={index}
                          className={`border border-[#E0E0E0] rounded-[10px]  overflow-hidden ${
                            isSingleCard ? "col-span-2" : ""
                          }`}
                          onClick={() =>
                            navigate(`/bazaar/service-details/${card._id}`, {
                              state: { title: card?.title },
                            })
                          }
                        >
                          <div className="bg-[#E0E0E0]">
                            <img
                              src={
                                validBanner ||
                                "https://placehold.co/300x300?text=No+Image"
                              }
                              alt="card images"
                              loading="lazy"
                              onError={(e) => {
                                e.target.src =
                                  "https://placehold.co/300x300?text=No+Image";
                              }}
                              className="h-[150px] w-full object-cover"
                            />
                          </div>

                          <div className="p-4 text-left space-y-3 min-h-[100px]">
                            <h2 className="text-sm font-medium line-clamp-2">
                              {card?.title}
                            </h2>
                            <p className="text-xs text-[#8F8F8F] line-clamp-2">
                              {card?.location}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <NoBazzar name={veiwData.name} />
                )}
              </div>
              {services?.length > 0 && (
                <div
                  onClick={() => navigate("/bazaar/buyer-Service")}
                  className="text-blue-600 text-sm font-semibold py-3 border-t text-center cursor-pointer  w-full"
                >
                  View More
                </div>
              )}
            </div>
          )}
          {/* Feed */}
         
          <div
            className={cx(
              "bg-white relative rounded-[27px] overflow-hidden border border-gray-300",
              {
                "col-span-2":
                  user_type === "GAP" ||
                  user_type === "PACE" ||
                  user_type === "BSW",
              }
            )}
          >
            <div
              className="py-4 px-5 text-white bg-cover text-left"
              style={{ backgroundImage: `url(${fristPostImg})` }}
            >
              <span className="text-lg font-medium">Activity on Feed</span>
            </div>

            <div className="p-4 h-[310px]  ">
              {Array.isArray(postData) && postData.length > 0 ? (
                postData.slice(0, 2).map((feed, index) => (
                  <div
                    key={index}
                    onClick={() => setActiveOn(true)}
                    className="flex justify-between items-center border p-3 rounded-lg my-2 cursor-pointer "
                  >
                    <div className="flex justify-start items-center gap-3 py-2">
                      <div
                        onClick={() => setActiveOn(true)}
                        className="bg-[#F5F5F5] cursor-pointer w-[130px] h-[90px] shrink-0 rounded-md overflow-hidden flex items-center justify-center text-sm text-gray-500"
                      >
                        {feed.content?.image?.[0] ? (
                          <img
                            src={feed.content.image[0]}
                            alt="feed-img"
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        ) : feed?.content?.video ? (
                          // <video
                          //   src={feed?.content?.video}
                          //   className="h-full w-full object-cover"
                          //   controls
                          // />
                          <VideoPost video_url={feed?.content?.video} />
                        ) : feed?.content?.imageId ? (
                          <>
                            <img
                              src={imageList[imageList.findIndex(i => i.id == feed?.content?.imageId)]?.image}
                              alt="feed-img"
                              className="h-full w-full object-cover"
                            />
                          </>
                        ) : feed?.content?.text ? (
                          <p className="p-2 text-center text-xs px-3 line-clamp-2 leading-[26px] ">
                            {feed?.content.text}
                          </p>
                        ) : (
                          <p className="p-2 text-center text-xs">No content</p>
                        )}
                      </div>

                      <div className="flex flex-col gap-2 justify-start text-left">
                        <h2 className="font-medium line-clamp-1">
                          {feed.author?.fname} {feed.author?.lname} posted on
                          the feed
                        </h2>
                        <p className="text-sm text-[#3D3D3D]">
                          <TimeAgo timeStamp={feed.createdAt} />
                        </p>
                        <div className="text-sm text-[#A3A3A3]">
                          {feed.likeCount} likes | {feed.commentCount} comments
                        </div>
                      </div>
                    </div>

                    <div
                      onClick={() => setActiveOn(true)}
                      className="bg-[#F5F5F5] p-1 rounded-full -rotate-90"
                    >
                      <DownArrow />
                    </div>
                  </div>
                ))
              ) : (
                <Nofeed name={veiwData.name} />
              )}
            </div>

            {postData.length > 2 && (
              <div
                onClick={() => setActiveOn(true)}
                className="text-blue-600 text-sm font-semibold py-3 border-t text-center cursor-pointer  w-full"
              >
                View More
              </div>
            )}
          </div>
    
        </div>

        <div
          className={cx("mt-6 grid grid-cols-1 gap-5", {
            hidden: activeOn === false,
          })}
        >
          <div
            className={cx(
              "bg-white rounded-[27px] overflow-hidden border border-gray-300 ",
              {
                "col-span-2": user_type === "GAP",
              }
            )}
          >
            <div
              className="py-4 px-5 text-white bg-cover text-left"
              style={{ backgroundImage: `url(${fristPostImg})` }}
            >
              <span className="text-lg font-medium">Activity on Feed</span>
            </div>
            <div className="p-3 space-y-4 px-2 mx-10 overflow-y-scroll">
              {postData.length > 0 ? (
                postData.map((feed) => (
                  <TextPost
                    key={"pr-" + feed._id}
                    postData={feed}
                    viewProfile={false}
                  />
                ))
              ) : (
                <Nofeed name={veiwData.name} />
              )}
              {hasMoreFeed && (
                <div
                  className="text-blue-600 text-sm font-semibold pt-3 border-t text-center cursor-pointer"
                  onClick={loadMoreFeed}
                >
                  View More
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {isAppoinmentForm && (
        <BookAppointment
          recipientId={userId}
          Modaltype={FormType}
          onClose={() => setisAppoinmentForm(false)}
          isOpen={isAppoinmentForm}
          coming_from="connext"
          appoointment_data={{}}
        />
      )}
      {upGradeUp && (
        <UpgradeConnect
          isOpen={upGradeUp}
          onClose={() => setupGradeUp(false)}
        />
      )}
    </div>

  
  

    
    
  );
};

export default ConProfile;

const Nofeed = ({ name }) => {
  return (
    <div className="flex justify-center items-center flex-col space-y-10 mt-4 py-10">
      <img src={noFeed} alt="noFeed" />
      <div className="text-[#666666] text-[14px] leading-[130%]">
        {name} has not posted on the feed yet.
      </div>
    </div>
  );
};

const NoBazzar = ({ name }) => {
  return (
    <div className="flex justify-center items-center flex-col space-y-14 py-10 ">
      <img src={nobazzar} alt="noFeed" />
      <div className="text-[#666666] text-[14px] leading-[130%] ">
        {name} has not listed a service on Bazaar yet.
      </div>
    </div>
  );
};
