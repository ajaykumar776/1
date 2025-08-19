import React from "react";
import { useNavigate } from "react-router-dom";
import emptyimg from "assets/images/bazaar/emptyImg.svg";

const BusinessCard = ({
  title,
  category,
  profileImage,
  name,
  location,
  banner_image = [],
  id,
  fname = "",
  lname = "",
}) => {
  const navigate = useNavigate();

  const validBanner = banner_image?.find((img) => img);

  return (
    <div
      onClick={() =>
        navigate(`/bazaar/service-details/${id}`, { state: { title } })
      }
      className="bg-white rounded-2xl p-3 xl:p-4 space-y-3 md:space-y-5 text-left cursor-pointer overflow-hidden shadow-md group  border flex flex-col justify-between items-start"
    >
      <div className="h-[100px] md:h-[128px] w-full rounded-md overflow-hidden bg-white border border-gray-200">
        {validBanner ? (
          <img
            src={validBanner}
            alt="Loading..."
            className="object-cover h-full w-full"
            onError={(e) => {
              e.target.src = emptyimg;
            }}
          />
        ) : (
          <img
            src={emptyimg}
            alt="emptyimg"
            className="object-cover h-full w-full"
          />
        )}
      </div>
      <div>
        <h1 className="text-[12px] md:text-base font-medium leading-[100%] line-clamp-1">
          {title}
        </h1>
        <h3 className=" text-[14px] text-[#8F8F8F] font-normal leading-[100%] line-clamp-1 mt-2">
          {category}
        </h3>
      </div>
      <div className="flex justify-start items-center gap-x-2  !overflow-hidden w-full ">
        <div className="w-[20px] md:w-[34px] h-[20px] md:h-[34px] rounded-full overflow-hidden border shrink-0">
          {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              className="object-cover h-full w-full"
              onError={(e) => {
                e.target.src = "https://placehold.co/28x28";
              }}
            />
          ) : (
            <div className="bg-[#FFD763] flex justify-center text-[12px] items-center h-full w-full">
              <span className="text-[#141414] font-semibold">
                {fname?.charAt(0)?.toUpperCase()}{lname?.charAt(0)?.toUpperCase()}
              </span>
            </div>
          )}
        </div>
        <div className="">
          <h1 className="text-[12px] md:text-[14px] font-medium line-clamp-1">
            {name}
          </h1>
          <p className=" text-[#8F8F8F] font-normal text-[10px] xl:text-[12px] line-clamp-1  pr-3">
            {location.length > 28 ? location.slice(0, 28) + "..." : location}
          </p>
        </div>
      </div>
      {/* <div onClick={() => navigate(`/bazaar/service-details`, { state: id })} */}
      <div
        onClick={() =>
          navigate(`/bazaar/service-details/${id}`, { state: { title } })
        }
        className="border w-full border-[#000] group-hover:bg-black group-hover:text-white text-center rounded-lg py-1 md:py-2 text-[12px] md:text-[14px] font-semibold cursor-pointer"
      >
        View Service
      </div>
    </div>
  );
};

export default BusinessCard;
