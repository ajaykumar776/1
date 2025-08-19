import React from "react";
import { useSelector } from "react-redux";

const growthMBA = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/MBAsset.png";
const growthGAP = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/gapBanner.svg";
const growthPace = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/paceBanner.svg";
const growthBsw = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/bswBanner.svg";


const GrowthPrograms = () => {
  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);

  const userType = c_user?.program_type?.type || "";

  const getImageSrc = (userType) => {
    switch (userType) {
      case "GAP":
        return growthGAP;
      case "MBA":
        return growthMBA;
      case "PACE":
        return growthPace;
      case "BSW":
        return growthBsw;
      default:
        return null;
    }
  };

  const imageSrc = getImageSrc(userType);

  return (
    <div className="grid lg:grid-cols-2">
      <div className="  py-3 md:py-14 relative order-2 lg:order-1">
        <div className="text-left">
          <span className="inline bg-[#E9EFFF] rounded-[23px] py-2 md:py-3 px-5 text-[#0156D2] text-[10px] md:text-[16px] font-medium leading-[15px]">
            GROWTH
          </span>
          <div className="text-[18px] md:text-[40px] text-[#141414] font-extrabold  md:leading-[54px] tracking-[-0.4px] my-4 md:my-10">
            <p>Embark on a</p>
            <p>Transformative Journey</p>
            <p>
              with our{" "}
              <span className="text-[#0156D2] md:tracking-[-2.1px]">
                {userType === "BSW"
                  ? "Resources"
                  : window.location.href.includes("/growth#my-resources")
                  ? "Resources"
                  : "Programs"}
              </span>
            </p>
          </div>
          <div className="text-[14px] md:text-[16px] text-[#7A7A7A] font-normal leading-[21px]">
            Designed to enrich your learning experience and hone vital business
            skills.
          </div>
        </div>
      </div>
      <div className="relative py-5 flex justify-center items-center order-1 bg-white lg:order-2">
        <img src={imageSrc} alt="growthBanner" className="object-cover" loading="lazy" />
      </div>
    </div>
  );
};

export default GrowthPrograms;
