import React from "react";
import FacebookIcon from "assets/icons/event/faceBook.svg";
import youtudeIcon from "assets/icons/event/youtudeIcon.svg";
import InstagramIcon from "assets/icons/event/instIcon.svg";
import linkedinIcon from "assets/icons/event/linkedIcon.svg";

const LINK_MAP = {
  rajiv: [
    {
      src: FacebookIcon,
      alt: "Facebook",
      link: "https://www.facebook.com/rajiv.talreja/",
    },
    {
      src: linkedinIcon,
      alt: "LinkedIn",
      link: "https://www.linkedin.com/in/rajivtalreja/?originalSubdomain=in",
    },
    {
      src: InstagramIcon,
      alt: "Instagram",
      link: "https://www.instagram.com/rajivtalreja/?hl=en",
    },
    {
      src: youtudeIcon,
      alt: "YouTube",
      link: "https://www.youtube.com/@Rajiv.Talreja/featured",
    },
  ],
  karn: [
    {
      src: FacebookIcon,
      alt: "Facebook",
      link: "https://www.facebook.com/karanhasija/",
    },
    {
      src: linkedinIcon,
      alt: "LinkedIn",
      link: "https://in.linkedin.com/in/karan-hasija",
    },
    {
      src: InstagramIcon,
      alt: "Instagram",
      link: "https://www.instagram.com/karanhasijaofficial/",
    },
    {
      src: youtudeIcon,
      alt: "YouTube",
      link: "https://www.youtube.com/c/KaranHasija",
    },
  ],
};

const EventFooter = ({ link_type = "rajiv" }) => {
  const socialIcons = LINK_MAP[link_type] || [];

  return (
    <div className="w-full mx-auto relative bg-white shadow-[0px_-16px_51px_0px_rgba(0,0,0,0.08)] py-4  lg:-mb-3 px-5 lg:px-10 z-10">
      <div className="flex flex-col xl:flex-row justify-between items-center gap-4">
        <div className="flex justify-center lg:justify-start items-center gap-4">
          {socialIcons.map((icon, index) => (
            <a
              key={index}
              href={icon.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={icon.alt}
            >
              <img
                src={icon.src}
                alt={icon.alt}
                className="hover:opacity-90 transition scale-95 hover:scale-100 duration-200"
              />
            </a>
          ))}
        </div>
        <div className="text-sm lg:text-[16px] font-normal text-[#071E23] md:leading-[32px] text-center xl:text-left">
          Copyright © {new Date().getFullYear()}, All rights reserved. Presented by Quantum Leap Learning Solutions Pvt. Ltd.
        </div>
      </div>

      <div className="h-[60px] lg:h-full"></div>
    </div>
  );
};

export default EventFooter;
