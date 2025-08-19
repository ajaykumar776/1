import React, { useEffect, useState, useCallback } from "react";
import fristPostImg from "../../assets/images/fristPostImg.svg";
import notYet from "../../assets/images/notYet.svg";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { getAllUsers } from "services/connextApi";

const Suggestions = React.memo(({ data, coming_from, isProficorn }) => {
  const navigate = useNavigate();
  const { auth } = useSelector((state) => state.app);
  const [suggestions, setSuggestions] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(false);

  // Use useCallback to memoize fetchSuggestions function
  const fetchSuggestions = useCallback(async () => {
    if (!auth?.user?.company_details?.[0]) return; // Check if company_details is available before fetching

    try {
      setLoading(true);
      const userDetails = auth?.user?.company_details?.[0] || {};
      // console.log(userDetails, "userDetails for suggestions");
      const params = {
        isRandom: true,
        isProficorn: isProficorn,
        "location[]": userDetails.location_obj?.length ? userDetails.location_obj.city : [],
        "industry[]": userDetails.industry?.length ? userDetails.industry : [],
      };
      
      const response = await getAllUsers({
        page: 1,
        limit: 10,
        ...params
      });

      if (response.status) {
        setSuggestions(response.response?.users || []);
      }
    } catch (error) {
      console.error("Error fetching suggestions: bvhg", error);
    } finally {
      setLoading(false);
    }
  }, [auth?.user?.company_details]); // Only re-run the callback if auth.user.company_details changes

  useEffect(() => {
    if (auth?.user?.company_details?.[0]) {
      fetchSuggestions(); // This will now only trigger when the component mounts or auth changes
    }
  }, [fetchSuggestions]); // Dependency on auth.user.company_details

  const SkeletonCard = () => (
    <div className="flex justify-between items-center gap-2 mb-4 border-b p-4 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gray-300 rounded-full" />
        <div className="space-y-2">
          <div className="h-4 w-32 bg-gray-300 rounded" />
          <div className="h-3 w-24 bg-gray-200 rounded" />
        </div>
      </div>
      <div className="h-8 w-[100px] bg-gray-300 rounded-full" />
    </div>
  );

  return (
    <>
      {(loading || suggestions.length > 0) && (
        <div className="bg-white rounded-[16px] overflow-hidden">
          <div
            className="py-4 w-full flex items-center bg-cover bg-no-repeat justify-between px-5 text-white"
            style={{ backgroundImage: `url(${fristPostImg})` }}
          >
            <span className="text-[16px] lg:text-[18px] font-normal text-[#FFFFFF]">
              Suggestions
            </span>
          </div>
          <div className="w-full">
            {loading ? (
              <div className="p-4 space-y-3">
                {[...Array(4)].map((_, index) => (
                  <SkeletonCard key={index} />
                ))}
              </div>
            ) : suggestions.length > 0 ? (
              <div>
                {(showAll ? suggestions : suggestions.slice(0, 2)).map(
                  (user, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center group gap-2 hover:bg-[#DFE8FF] text-[#141414] border-b p-4"
                    >
                      <div className="flex items-start justify-start gap-3">
                        <div
                          onClick={() =>
                            navigate(`/connext-profile/${user?.user_id}`)
                          } className="w-10 h-10 bg-[#FFE175] overflow-hidden cursor-pointer rounded-full flex justify-center items-center shrink-0">
                          {user.profile_url ? (
                            <img
                              src={user.profile_url}
                              alt="Profile"
                              className="w-full h-full rounded-full bg-white object-cover"
                              onError={(e) => {
                                e.target.src = "https://placehold.co/40x40";
                              }}
                            />
                          ) : (
                            <span className="font-semibold text-sm">
                              {user?.fname?.charAt(0)?.toUpperCase()}
                              {user?.lname?.charAt(0)?.toUpperCase()}
                            </span>
                          )}
                        </div>
                        <div className="text-left space-y-3 ">
                          <div
                            onClick={() =>
                            navigate(`/connext-profile/${user?.user_id}`)
                          } className="text-[16px] cursor-pointer font-medium leading-[130%] break-all  line-clamp-1">
                            {user?.fname} {user?.lname} 
                          </div>
                          <div className="text-[#5278FF]  bg-[rgba(82,120,255,0.08)] text-[12px] rounded-[4px] py-1 px-2 font-medium  break-all  line-clamp-1">
                            {user?.industry}
                          </div>
                             <div className="text-[#666666] text-[14px] font-normal leading-[100%] tracking-[-0.028px]">
                        {user.location}
                      </div>
                        </div>
                      </div>
                      <div className="flex justify-center items-center shrink-0">
                        <button
                          onClick={() =>
                            navigate(`/connext-profile/${user?.user_id}`)
                          }
                          className="text-[14px] font-medium leading-[14px] border group-hover:bg-[#141414] group-hover:text-white border-[#141414] py-2 px-5 rounded-full"
                        >
                          View Profile
                        </button>
                      </div>
                    </div>
                  )
                )}
                <div
                  onClick={() => navigate("/connext#explore")}
                  className="text-[#141414] text-center text-[14px] py-4 font-medium leading-[14px] hover:underline decoration-solid cursor-pointer"
                >
                  View All
                </div>
              </div>
            ) : (
              <div className="py-10 text-center">
                <img src={notYet} alt="notYet" className="mx-auto mb-4" />
                <p className="text-[#141414] text-[18px] font-medium leading-[100%] my-2">
                  You currently have no connection Suggestion.
                </p>
                <p className="text-[#525252] text-[15px] font-medium leading-[100%]">
                  Please add connections to grow your network.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
});

export default Suggestions;
