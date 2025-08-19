import React, { useEffect } from "react";
import bestBgImg from "assets/images/bazaar/bestBgImg.png";
import BusinessCard from "../../common/BusinessCard";
import BazaarComWork from "../../common/BazaarComWork";
import { getSellerDashboard } from "services/bazaarApi";
import { useNavigate } from "react-router-dom";
import Explorebg from "assets/images/bazaar/Explorebg.png";

const BestService = ({ services }) => {
  const navigate = useNavigate();
  useEffect(() => {
    getSellerDashboard();
  }, []);

  const categories = [
    { icon: "📚", label: "Compliance & Legal" },
    { icon: "💰", label: "Financial Services" },
    { icon: "📈", label: "Digital Marketing" },
    { icon: "👥", label: "HR & Workforce" },
    { icon: "💻", label: "IT & Tech" },
    { icon: "🏗️", label: "Infrastructure & Operations" },
  ];

  return (
    <>
      <div className="relative ">
        <div className="absolute top-0 left-0 ">
          <img
            src={bestBgImg}
            alt="Best background"
            className="object-cover w-full h-[200px] md:h-full"
          />
        </div>
        <div className="relative pt-5">
          <div className="py-5">
            <h1 className="text-[18px] md:text-xl xl:text-2xl font-semibold">
              Find the Best Services for Your Business
            </h1>
            <p className="hidden md:inline text-[14px] xl:text-base mt-2 font-normal">
              Explore a Wide Range of Top Services Tailored to Your Business
              Needs
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5 xl:gap-8 mx-3 md:mx-5">
            {Array.isArray(services) && services?.length > 0 ? (
              services.map((card) => (
                <BusinessCard
                  key={card?._id}
                  id={card?._id}
                  title={card?.title}
                  category={card?.industry}
                  profileImage={card?.createdBy?.profile_url}
                  name={`${card?.createdBy?.fname} ${card?.createdBy?.lname}`}
                  location={card?.location}
                  banner_image={card?.images}
                  fname={card?.createdBy?.fname}
                  lname={card?.createdBy?.lname}
                />
              ))
            ) : (
              <div className="col-span-full flex justify-center items-center">
                <p className="text-center text-[14px] xl:text-base font-normal mt-5">
                  No Services Found
                </p>
              </div>
            )}
          </div>
          {/* {services?.length > 8 && ( */}
          <div
            onClick={() => navigate(`/bazaar/buyer-Service`)}
            className="text-center cursor-pointer hover:underline text-[#0B3CFF] text-[12px] md:text-[14px] font-semibold mt-5 md:mt-10"
          >
            VIEW MORE
          </div>
          {/* )} */}
        </div>
      </div>

      <div
        className="bg-cover bg-center bg-no-repeat py-5 my-16"
        style={{ backgroundImage: `url(${Explorebg})` }}
      >
        <div className="w-[94%] xl:w-[80%] mx-auto">
          <div className="pb-5">
            <h1 className="text-[18px] md:text-xl xl:text-2xl font-semibold">
              Must - Have Services for MSMEs
            </h1>
            <p className="hidden md:inline text-base mt-4 font-normal">
              Discover a wide range of sectors to meet your specific needs and
              help you achieve your business goals
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-10 gap-y-3 mt-4">
            {categories.map((category, index) => (
              <div
                key={`category-${index}`}
                className="bg-white py-2 px-4 rounded-lg text-[14px] md:text-base cursor-pointer"
                onClick={() =>
                  navigate(
                    `/bazaar/buyer-Service?category=${encodeURIComponent(
                      category.label
                    )}`
                  )
                }
              >
                <span className="mr-2">{category.icon}</span>
                {category.label}
              </div>
            ))}
          </div>

          <div
            onClick={() => navigate("/bazaar/buyer-Service")}
            className="text-center text-[#0B3CFF] text-[14px] font-semibold mt-6"
          >
            <span className="hover:underline cursor-pointer">VIEW MORE</span>
          </div>
        </div>
      </div>

      <BazaarComWork type="buyer" />
    </>
  );
};

export default BestService;
