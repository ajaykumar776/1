import React, { useEffect, useState } from "react";
import LinkedinIcon from "../../assets/IconComponents/LinkedinIcon";
import FacebookIcon from "../../assets/IconComponents/FacebookIcon";
import InstagramIcon from "../../assets/IconComponents/InstagramIcon";
import TwittersIcon from "../../assets/IconComponents/TwittersIcon";
import ArrowIcon from "../../assets/IconComponents/ArrowIcon";
// import shadowEffect from '../../assets/images/shadowEffect.png';
import { Link } from "react-scroll";
import Button from "components/shared/Button";
import { useDispatch } from "react-redux";
import LoginComponent from "components/landingPage/LoginComponent";
import { setInput } from "@feature/slice/appSlice";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { useToast } from "components/shared/ToastManager";
import tickmark from "../../assets/icons/TickMark.svg";

const logoAone = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/logoAone.svg";


const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { loginPage } = useSelector((state) => state.app);

  const dispatch = useDispatch();
  const navigate = useNavigate();
   const showToast = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Show when scroll is within the first 100px or last 100px
      if (scrollTop < 200 || scrollTop + windowHeight > documentHeight - 200) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup the event listener on component unmount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const socialMediaLinks = [
    {
      id: "linkedin",
      Icon: LinkedinIcon,
      url: "https://in.linkedin.com/company/quantumleaplearningsolutions",
    },
    {
      id: "facebook",
      Icon: FacebookIcon,
      url: "https://www.facebook.com/QuantumLeapLearningSolutions/",
    },
    {
      id: "instagram",
      Icon: InstagramIcon,
      url: "https://www.instagram.com/ql_businesscoaching/",
    },
    {
      id: "twitter",
      Icon: TwittersIcon,
      url: "https://x.com/QLeap_Learning",
    },
  ];

  const fixedText = "Enter your registered ";
  const dynamicParts = ["Phone number", "Email address"];

  const [dynamicPartIndex, setDynamicPartIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDynamicPartIndex((prevIndex) => (prevIndex + 1) % dynamicParts.length);
    }, 2000); // Change dynamic part every 3 seconds

    return () => clearInterval(interval);
  }, []);

 const [inputValue, setInputValue] = useState("");
  const [isValidEmail, setIsValidEmail] = useState(false);
  const [addValue, setAddValue] = useState(false);

  const handleChange = (e) => {
    const value = e.target.value;
    setInputValue(value);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsValidEmail(emailRegex.test(value));
  };

  const handleSubmit = () => {
    if (isValidEmail) {
      setAddValue(true);
      setInputValue(""); // Optionally clear input
      showToast("Thank you for subscribing to our newsletter!", "success");
    } else {
      // alert("Please enter a valid email address.");
        showToast("Please enter a valid email address.", "error");
    }
  };
  return (
    <>
      <div className=" relative overflow-auto pb-10 w-full px-5 lg:px-10 xl:px-16">
        <div className=" sm:p-5">
          <div className="bg-[#FFFFFF] p-5 rounded-[16px] relative z-10">
            <div className="flex justify-start md:justify-between  items-center gap-4 flex-col md:flex-row py-4">
              <img src={logoAone} alt="logoAone" className="object-contain" />
              <div className="text-[#000000] text-[14px] leading-[21px] font-medium flex justify-end items-center gap-x-7">
                <Link
                  to="Feature"
                  smooth={true}
                  duration={500}
                  className="cursor-pointer hover:underline"
                >
                  Feature
                </Link>
                <Link
                  to="Faq"
                  smooth={true}
                  duration={500}
                  className="cursor-pointer hover:underline"
                >
                  FAQ
                </Link>
                <a
                  href="/customers-documents?tab=termconditions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer hover:underline"
                >
                  Terms and conditions
                </a>
              </div>
            </div>
            <div className="flex justify-between items-center py-6 flex-col md:flex-row gap-4">
              <div className="flex justify-start items-center gap-3">
                {socialMediaLinks.map(({ id, Icon, url }) => (
                  <a
                    key={id}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
              <div className="text-[#000000] text-[14px] leading-[21px] font-medium flex justify-end items-center gap-x-7">
                <a
                  href="mailto:support@qloneapp.com"
                  className="hover:underline"
                >
                  support@qloneapp.com
                </a>
              </div>
            </div>
          </div>

          <div className="flex justify-between flex-col md:flex-row items-center gap-x-5 my-10">
            <div className=" leading-[33px] font-inter font-bold  text-[24px] md:text-[35px] xl:text-[40px] md:leading-[52px] text-[#1C1B1D] text-left w-full py-2 ">
              <h2>Join us today and</h2>
              <h2>revolutionize your business!</h2>
            </div>


         <div className="w-full">
      {addValue ? (
        <div className="text-[#000000] text-sm  md:text-[16px]  leading-[22px] pt-10 font-medium  flex justify-end items-center gap-x-2">
           
            <img src={tickmark} alt="tickmark" /> Thank you for subscribing to our newsletter!

        </div>
      ) : (
        <>
          <div className="text-[#000000] text-[16px] leading-[22px] text-left pb-3">
            Sign up to our newsletter
          </div>

          <div className="relative group">
            <input
              type="text"
              placeholder="Email Address Here"
              className="py-3 px-5 rounded-lg w-full h-[55px] outline-none text-sm font-medium
                ring-1 ring-[#A9AAB3] focus:ring-1 focus:ring-[#FFC938] 
                focus:shadow-sm focus:shadow-[#FFC938] transition duration-300"
              value={inputValue}
              onChange={handleChange}
               onKeyDown={(e) => {
                if (e.key === "Enter") {
                handleSubmit();
                }
              }}
            />

            <div
              onClick={handleSubmit}
              className={`absolute right-0 rounded-tr-lg rounded-br-lg top-1/2 transform -translate-y-1/2 
                w-[55px] h-[55px] flex justify-center items-center cursor-pointer transition
                ${
                  inputValue
                    ? "bg-[linear-gradient(5.12deg,_#EF9A19_-0.37%,_#FFC938_108.9%)]"
                    : "bg-transparent"
                }`}
            >
              <ArrowIcon width="20" height="12" color="#000" />
            </div>
          </div>
        </>
      )}
    </div>


          </div>

          <div className="flex justify-between items-center text-[#000000] text-[14px] leading-[20px] font-normal ">
            <a
              href="/customers-documents?tab=privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer hover:underline"
            >
              Privacy policy
            </a>
            <span className=" hidden md:block">
              © Quantum Leap Learning Solutions Pvt. Ltd.{" "}
              {new Date().getFullYear()} All rights reserved.
            </span>
            <span className=" block md:hidden">
              © {new Date().getFullYear()} — Copyright
            </span>
          </div>
        </div>

        {/* Positioned shadow image */}
        {/* <img 
        src={shadowEffect} 
        alt="Shadow Effect" 
        className="absolute bottom-0 left-[20%] z-50 w-full object-cover rotate-90" 
      /> */}
      </div>

      <div
        className={`bg-white hidden md:block  px-5 lg:px-10 xl:px-16 py-3 fixed bottom-0 left-0 w-full z-40 shadow-md border-t border-gray-200 transition-transform duration-300 ${
          isVisible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        {/* Add your content here */}

        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          {/* Text Section */}
          <div className="text-left">
            <p className="text-lg font-medium leading-6 text-gray-800">
              Impactful business growth starts here
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Enter your details and start exploring!
            </p>
          </div>

          {/* Input and Button Section */}
          <div className="flex flex-col sm:flex-row justify-end items-center gap-4 sm:gap-x-5 shrink-0 w-full sm:w-auto">
            <input
              type="text"
              value={loginPage.input}
              disabled={isModalOpen ? "disabled" : ""}
              placeholder={`${fixedText}${dynamicParts[dynamicPartIndex]}`}
              className=" px-4 rounded-lg w-full sm:w-[350px] h-[53px] outline-none
										ring-1 ring-gray-300 focus:ring-2 focus:ring-[#FFC938] 
										focus:shadow-md focus:shadow-[#FFC938] transition duration-300"
              onChange={(e) => dispatch(setInput(e.target.value))}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  openModal();
                }
              }}
            />

            <Button
              label="Log In"
              customClass="w-full sm:w-[120px] mt-4 sm:mt-0 h-[50px]"
              onClick={() => openModal()}
            />
          </div>
        </div>
      </div>

      {isModalOpen && (
        <LoginComponent isOpen={isModalOpen} closeCall={closeModal} />
      )}
    </>
  );
};

export default Footer;
