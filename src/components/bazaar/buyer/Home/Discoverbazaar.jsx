import React, { useState, useEffect } from "react";
import discoverBg from "assets/images/bazaar/discoverBg.png";
import ProfileCard from "../../common/ProfileCard";
import { useNavigate } from "react-router-dom";
import { getSellers } from "services/bazaarApi";

const Discoverbazaar = () => {
  const navigate = useNavigate();
  const [sellers, setSellers] = useState([]);

  useEffect(() => {
    const getMSMESellersProfiles = async () => {
      try {
        const response = await getSellers({ page: 1, limit: 4 });
        setSellers(response?.response?.data || []);
      } catch (error) {
        console.error("Failed to fetch sellers:", error);
      }
    };

    getMSMESellersProfiles();
  }, []);

  return (
    <>
      <div
        className="bg-cover bg-center bg-no-repeat py-10"
        style={{ backgroundImage: `url(${discoverBg})` }}
      >
        <div className="w-[94%] xl:w-[80%] mx-auto">
          <div className="pb-5">
            <h1 className="text-[18px] md:text-xl xl:text-2xl font-semibold">
              Discover more MSME sellers
            </h1>
            <p className="hidden md:inline text-[14px] xl:text-base mt-2 font-normal">
              Find services from the best sellers to take your business to the
              next level!
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-4">
            {sellers?.length > 0 ? (
              sellers?.map((seller, index) => {
                const firstName = seller?.fname || "";
                const lastName = seller?.lname || "";
                const fullName = `${firstName} ${lastName}`.trim() || "Unknown";
                const imageUrl = seller?.profile_url;
                const user_id = seller?._id;
                const location = seller?.company_details?.location;
                return (
                  <ProfileCard
                    key={
                      seller?.id || `${fullName.replace(/\s/g, "")}-${index}`
                    }
                    name={fullName}
                     fname={seller?.fname || ""}
                    lname={seller?.lname || ""}
                    profession={location || "____"}
                    image={imageUrl}
                    user_id={user_id}
                  />
                );
              })
            ) : (
              <div className="text-center col-span-4 text-[#8F8F8F] text-[12px] md:text-[14px] font-normal mt-5 md:mt-10">
                No Sellers found
              </div>
            )}
          </div>
          {sellers.length > 0 && (
            <div className="text-center text-[#0B3CFF] text-[12px] md:text-[14px] font-semibold mt-10">
              <span
                className="hover:underline cursor-pointer"
                onClick={() => navigate("/bazaar/buyer-seller")}
              >
                VIEW MORE
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Looking for Something Section */}
      {/* <div
        className="bg-cover bg-center bg-no-repeat pt-5 pb-14 mb-5 md:mb-10"
        style={{ backgroundImage: `url(${LookingBg})` }}
      >
        <div className="w-[80%] mx-auto">
          <div className="pb-4">
            <h1 className="text-[18px] md:text-xl xl:text-2xl font-semibold">
              Did not find what you were looking for?
            </h1>
            <p className="hidden md:inline text-base mt-2 font-normal">
              Looking for something specific? Tell us your requirements, and we'll help you find it.
            </p>
          </div>

          <div className="bg-white inline-block rounded-lg border border-[#000] py-2 px-8 cursor-pointer">
            <span className="text-[14px] md:text-base font-semibold text-[#000]">
              Tell us your Requirement
            </span>
          </div>
        </div>
      </div> */}
    </>
  );
};

export default Discoverbazaar;
