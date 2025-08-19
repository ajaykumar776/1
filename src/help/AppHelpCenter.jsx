import React, { useState } from "react";
import searchIcon from "../assets/icons/searchIcon.svg";
import contextIcon from "../assets/icons/contextIcon.svg";
import mailIcon from "../assets/icons/mailIcon.svg";
import loactionIcon from "../assets/icons/loactionIcon.svg";
import { useNavigate } from "react-router-dom";
import bgHelp from "../assets/images/helpBg.svg";
import bgcardHelp from "../assets/images/bgCardHelp.svg";
import Wirefirming from "../assets/icons/Wirefirming.svg";
import bazaarHelp from "../assets/icons/bazaarHelp.svg";
import growthIcon from "../assets/icons/growthIcon.svg";
import HomeWedLayout from "components/HomeFeed/HomeWedLayout";
import DownArrow from "assets/IconComponents/DownArrow";
import { Link } from "react-router-dom";



const AppHelpCenter = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const cardData = [
    {
      icon: Wirefirming,
      title: "Login",
      tags: ["1 videos"],
      content: [
        {
          tambImg:
            "https://d1muf25xaso8hp.cloudfront.net/https%3A%2F%2F406613acaf18756ba43698c47fe4ee68.cdn.bubble.io%2Ff1711967161388x537892346817062000%2FLOGIN%2520OTP.png?w=384&h=213&auto=compress&dpr=2&fit=max",
          videoUrl: "//www.youtube.com/embed/OWTEuD5dAWg?rel=0&enablejsapi=1",
          title: "How to Login using OTP",
        },
      ],
    },
    {
      icon: contextIcon,
      title: "Home",
      tags: ["2 videos"],
      content: [
        {
          tambImg:
            "https://d1muf25xaso8hp.cloudfront.net/https%3A%2F%2F406613acaf18756ba43698c47fe4ee68.cdn.bubble.io%2Ff1711971900394x124147260372371890%2F1homefeed%2520wt.jpg?w=384&h=213&auto=compress&dpr=2&fit=max",
          videoUrl: "//www.youtube.com/embed/mUnG5I1mSTM?rel=0&enablejsapi=1",
          title: "Home feed Walkthorugh",
        },
        {
          tambImg:
            "https://d1muf25xaso8hp.cloudfront.net/https%3A%2F%2F406613acaf18756ba43698c47fe4ee68.cdn.bubble.io%2Ff1711972161995x735754149666337500%2F2post.jpg?w=384&h=213&auto=compress&dpr=2&fit=max",
          videoUrl: "//www.youtube.com/embed/P-x-H8CBCoE?rel=0&enablejsapi=1",
          title: "How to post on QL One App",
        },
      ],
    },
    {
      icon: growthIcon,
      title: "Growth",
      tags: ["4 videos", "2 Documents"],
      content: [
        {
          tambImg:
            "https://d1muf25xaso8hp.cloudfront.net/https%3A%2F%2F406613acaf18756ba43698c47fe4ee68.cdn.bubble.io%2Ff1711972773963x866446330237132400%2F3notes.jpg?w=384&h=213&auto=compress&dpr=2&fit=max",
          videoUrl: "//www.youtube.com/embed/h5S1zOyCQYk?rel=0&enablejsapi=1",
          title: "How to Add Notes",
        },
        {
          tambImg:
            "https://d1muf25xaso8hp.cloudfront.net/https%3A%2F%2F406613acaf18756ba43698c47fe4ee68.cdn.bubble.io%2Ff1713853341201x564546286973784060%2F4.png?w=384&h=213&auto=compress&dpr=2&fit=max",
          videoUrl: "//www.youtube.com/embed/3k82d57AEms?rel=0&enablejsapi=1",
          title: "How to watch programs ?",
        },
        {
          tambImg:
            "https://d1muf25xaso8hp.cloudfront.net/https%3A%2F%2F406613acaf18756ba43698c47fe4ee68.cdn.bubble.io%2Ff1713857237003x149120876661759780%2F5.png?w=384&h=213&auto=compress&dpr=2&fit=max",
          videoUrl: "//www.youtube.com/embed/CvRWU3VzyeU?rel=0&enablejsapi=1",
          title: "How to access resources",
        },
        {
          tambImg:
            "https://d1muf25xaso8hp.cloudfront.net/https%3A%2F%2F406613acaf18756ba43698c47fe4ee68.cdn.bubble.io%2Ff1714031676618x732615531284853500%2F8.png?w=384&h=213&auto=compress&dpr=2&fit=max",
          videoUrl: "//www.youtube.com/embed/M1Pt4ZcHMCA?rel=0&enablejsapi=1",
          title: "How to Implement BHC ?",
        },
      ],
    },
    {
      icon: contextIcon,
      title: "Connext",
      tags: ["1 videos"],
      content: [
        {
          tambImg:
            "https://d1muf25xaso8hp.cloudfront.net/https%3A%2F%2F406613acaf18756ba43698c47fe4ee68.cdn.bubble.io%2Ff1711967341161x813725419205895800%2FConnext.png?w=384&h=213&auto=compress&dpr=2&fit=max",
          videoUrl: "//www.youtube.com/embed/9HxWtPZ89_8?rel=0&enablejsapi=1",
          title: "How to send connection request on connext",
        },
      ],
    },
    {
      icon: bazaarHelp,
      title: "Bazaar",
      tags: ["3 video"],
      content: [
        {
          tambImg:
            "https://d1muf25xaso8hp.cloudfront.net/https%3A%2F%2F406613acaf18756ba43698c47fe4ee68.cdn.bubble.io%2Ff1711967057774x793564697664876300%2FWhat%2520is%2520bazaar.png?w=384&h=213&auto=compress&dpr=2&fit=max",
          videoUrl: "//www.youtube.com/embed/saR6DxyOyH8?rel=0&enablejsapi=1",
          title: "What is Bazaar",
        },
        {
          tambImg:
            "https://d1muf25xaso8hp.cloudfront.net/https%3A%2F%2F406613acaf18756ba43698c47fe4ee68.cdn.bubble.io%2Ff1713951201827x803516561109947000%2F6.png?w=384&h=213&auto=compress&dpr=2&fit=max",
          videoUrl: "//www.youtube.com/embed/paquEjsBIlg?rel=0&enablejsapi=1",
          title: "How to find service on Bazaar ?",
        },
        {
          tambImg:
            "https://d1muf25xaso8hp.cloudfront.net/https%3A%2F%2F406613acaf18756ba43698c47fe4ee68.cdn.bubble.io%2Ff1713951661388x484164595364504400%2F7.png?w=384&h=213&auto=compress&dpr=2&fit=max",
          videoUrl: "//www.youtube.com/embed/3SZovj3YT9o?rel=0&enablejsapi=1",
          title: "How to contact seller on Bazaar ?",
        },
      ],
    },
  ];

  const filteredData = cardData.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <HomeWedLayout>
      <div className="p-5 max-w-[1220px] mx-auto">
        <div
          className=" py-10 rounded-3xl space-y-10 bg-no-repeat relative  bg-cover bg-center"
          style={{ backgroundImage: `url(${bgHelp})` }}
        >

<Link
        to={-1}
        className="bg-[#FFFFFF1A] px-2 py-1 rounded-full absolute top-2 left-2 hidden md:inline-flex items-center"
      >
        <DownArrow className="text-white  rotate-90" size="w-5 h-5" />
        <span className="text-white ml-1 font-medium leading-[100%]">Back</span>
      </Link>



          <h2 className="font-bold text-[20px] md:text-[32px] leading-[50px] text-white">
            QL One App Help Center
          </h2>

          <div className="relative  px-2 py-3 flex items-center bg-[#FAFAFA] rounded-[10px] max-w-[943px] w-[90%] sm:w-[70%] mx-auto">
            <img src={searchIcon} alt="search" className="w-5 h-5" />
            <input
              type="text"
              placeholder="Type Here"
              className="w-full pl-4 outline-none bg-transparent"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-4">
          <h2 className="font-bold text-[16px] md:text-[18px] leading-[140%] text-[#292929] text-left mt-3 ">
            Select the section you are facing trouble in:
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
            {filteredData.map((item, index) => (
              <div
                key={index}
                className=" rounded-[10px] p-4 md:p-7 space-y-3 border border-[#EBEBEB] bg-no-repeat  bg-cover bg-center"
                style={{ backgroundImage: `url(${bgcardHelp})` }}
                onClick={() => {
                  navigate("/help-content", { state: { item } });
                }}
              >
                <img
                  src={item.icon}
                  alt={`${item.title} icon`}
                  className="w-10 h-10"
                />
                <h1 className="font-bold text-base md:text-[20px] text-left">
                  {item.title}
                </h1>

                <div className="flex items-center gap-2 flex-wrap">
                  {item.tags.map((tag, tagIndex) => (
                    <div
                      key={tagIndex}
                      className="bg-[#EFF4FD] rounded-sm inline-block py-2 px-3 text-[12px] font-medium leading-[100%]"
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="border border-[#E0E0E0] rounded-2xl overflow-hidden my-7">
            <h2 className="bg-gradient-to-r from-[#2C70DD] to-[#6196FB] text-base md:text-[20px] text-left font-bold text-white py-3 px-5">
              Contact us
            </h2>

            <div className="p-3">
              <h3 className="text-sm md:text-base font-medium text-left">
                If you would like to speak to our customer experience
                representatives you can reach us on chat, call or mail
              </h3>

              <div className="grid md:grid-cols-2 gap-5 py-5 border-b mb-4">
                <div className="bg-[#F0F5FD] rounded-2xl py-5 px-5 text-left space-y-3">
                  <div className=" text-base md:text-[20px] font-medium leading-[100%] flex items-center">
                    <img
                      src={mailIcon}
                      alt="mailIcon"
                      className="object-contain inline-block mr-2"
                    />
                    Mail
                  </div>
                  <h2 className="text-sm md:text-[16px] font-medium leading-[100%]">
                    Reach out to us via email
                  </h2>
                  <p className="text-[#7D7D7D] text-[14px] ">
                    support@quantumleap.co.in
                  </p>
                </div>
                <div className="bg-[#F0F5FD] rounded-2xl py-5 px-5 text-left space-y-3">
                  <div className=" text-base md:text-[20px] font-medium leading-[100%] flex items-center">
                    <img
                      src={loactionIcon}
                      alt="loactionIcon"
                      className="object-contain inline-block mr-2"
                    />
                    Location
                  </div>
                  <h2 className=" text-sm md:text-[16px] font-medium leading-[100%]">
                    Reach out to us via email
                  </h2>
                  <p className="text-[#7D7D7D] text-[14px] ">
                    86, Shubhodaya, 3rd Floor, Railway Parallel Rd, Kumara Park
                    West, Seshadripuram, Bengaluru, Karnataka 560020
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HomeWedLayout>
  );
};

export default AppHelpCenter;
