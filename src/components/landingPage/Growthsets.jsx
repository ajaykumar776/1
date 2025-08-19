import React, { useEffect, useState } from "react";


import {
  BazaarIcon,
  ContecxtIcon,
  FeedIcon,
  GrowsetIcon,
} from "../../assets/IconComponents/GrowsetIcon";
import cx from "classnames";
import LoginForm from "../onBoarding/LoginFrom";


const growthimg = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/landing/GrowthImg.svg";
const connext = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/landing/connextImg.svg";
const bazaar = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/landing/bazaarImg.svg";
const feed = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/landing/feedImg.svg";


// changing image

const smGrowth = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/landing/smGrowth.svg";
const smConnext = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/landing/smConnext.svg";
const smBazzar = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/landing/smBazaar.svg";
const smFeed = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/landing/smFeed.svg";

const Growthsets = () => {
  const [activeSection, setActiveSection] = useState(1);
  const [visibleSections, setVisibleSections] = useState([]);

  const [loginModel, setLoginModel] = useState(false);
  const openModal = () => setLoginModel(true);
  const closeModal = () => setLoginModel(false);

  const growthsetData = [
    {
      id: 1,
      minTitle: "Growth",
      title: "Business growth gets simpler",
      subtitle: "Practical, implementable resources at your fingertips!",
      image: growthimg,
      smImage: smGrowth,
      icon: GrowsetIcon,
    },
    {
      id: 2,
      minTitle: "Connext",
      title: "Build your exclusive MSME community",
      subtitle: "Learn & share from like-minded business owners",
      image: connext,
      icon: ContecxtIcon,
      smImage: smConnext,
    },
    {
      id: 3,
      minTitle: "Bazaar",
      title: "Easy Business Deal Solutions",
      subtitle: "Access and list verified products and services with ease!",
      image: bazaar,
      smImage: smBazzar,
      icon: BazaarIcon,
    },
    {
      id: 4,
      minTitle: "Feed",
      title: "Learn and have Conversations",
      subtitle:
        "Post questions, celebrate your wins or just a space to share gratitude and joy",
      image: feed,
      smImage: smFeed,
      icon: FeedIcon,
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const sectionId = parseInt(entry?.target?.id);
          if (entry?.isIntersecting) {
            setActiveSection(sectionId);
            setVisibleSections((prevVisible) => [...prevVisible, sectionId]);
          } else {
            setVisibleSections((prevVisible) =>
              prevVisible?.filter((id) => id !== sectionId)
            );
          }
        });
      },
      { threshold: 0.1 }
    );

    growthsetData.forEach((section) => {
      const sectionElement = document.getElementById(section.id);
      if (sectionElement) {
        observer.observe(sectionElement);
      }
    });

    return () => {
      observer?.disconnect();
    };
  }, []);

  const scrollToElement = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      console.warn(`Element with ID ${id} not found!`);
    }
  };

  return (
    <div className="bg-[#fcf7ef] relative" id="Feature">
      <div className="flex flex-col">
        {growthsetData?.map(
          ({ image, minTitle, title, subtitle, id, icon: Icon, smImage }) => (
            <div
              key={id}
              id={id}
              className="min-h-screen flex flex-col sm:flex-row justify-center items-center gap-5 py-12 relative"
            >
              <div className="w-full md:w-1/2">
                <img
                  src={image}
                  alt={minTitle}
                  className="w-full h-auto object-contain hidden md:block"
                  quality={90}
                  loading="lazy"
                />
                <img
                  src={smImage}
                  alt={smImage}
                  className="w-[90%] h-[90%] mx-auto object-contain block md:hidden"
                  quality={90}
                    loading="lazy"
                />
              </div>

              <div className="w-full md:w-1/2 text-[#1C1B1D] text-left px-6 lg:px-14 space-y-4 lg:space-y-7">
                <span className="text-[14px] md:text-[24px] leading-[30px] font-medium text-[#832EF4]">
                  {minTitle}
                </span>
                <h1 className="text-[24px] font-inter md:text-[34px] lg:text-[40px] leading-[35px] md:leading-[48px] font-extrabold">
                  {title}
                </h1>
                <h2 className="text-[16px] leading-[28px] font-normal">
                  {subtitle}
                </h2>

                <div className="inline-block">
                  <button
                    onClick={openModal}
                    className="
      text-[18px] leading-[21px] font-medium border border-[#1C1B1D] 
      rounded-md py-3 px-7 
      hover:bg-gradient-to-t from-[#EF9A19] to-[#FFC938] 
      hover:border-[#FFC938] 
      transition duration-300
    "
                  >
                    Get Started Now
                  </button>
                </div>
              </div>

              {visibleSections?.includes(id) && (
                <div className="hidden md:block fixed right-[3%] lg:right-[5%] xl:right-[6%] top-1/2 transform -translate-y-1/2 space-y-3 bg-[#E7E3DB] rounded-full  p-1 lg:p-2">
                  {growthsetData.map(({ id: dotId, icon: Icon }) => (
                    <div
                      key={dotId}
                      className={cx(
                        "w-[32px] h-[32px] rounded-full bg-[#E7E3DB] hover:bg-[#832EF4]",
                        {
                          "!bg-[#832EF4]": activeSection === dotId,
                        }
                      )}
                      style={{
                        opacity: activeSection === dotId ? 1 : 0.5,
                      }}
                    >
                      <a
                        href={`#${dotId}`}
                        className="cursor-pointer"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToElement(dotId);
                        }}
                      >
                        <Icon isActive={activeSection === dotId} />
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        )}
      </div>
      {loginModel && (
        <LoginForm isModalVisible={loginModel} onModalClose={closeModal} />
      )}
    </div>
  );
};

export default Growthsets;
