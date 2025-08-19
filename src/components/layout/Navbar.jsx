import React, { useState } from "react";

import hamburger from "../../assets/icons/hamburger.png";
import CrossSy from "../../assets/icons/CrossSy.png";
import { Link } from "react-scroll";
import Button from "../shared/Button";
import LoginForm from "../onBoarding/LoginFrom";

const logoAone = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/logoAone.svg";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const [loginModel, setLoginModel] = useState(false);
  const openModal = () => setLoginModel(true);
  const closeModal = () => setLoginModel(false);

  return (
    <div className="pt-4 pb-2 sticky top-0 z-50 bg-[#fcf7ef] w-full px-5 lg:px-10 xl:px-16">
      <div className="flex justify-between items-center px-4">
        {/* Logo */}
        <div className="text-white font-bold text-lg relative z-50">
          <img src={logoAone} alt="logoAone" className="object-contain" />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex justify-end items-center gap-x-6 text-[#1C1B1D] text-[18px] leading-[20px] font-normal">
          <Link
            to="Feature"
            smooth={true}
            duration={500}
            className="cursor-pointer"
          >
            Feature
          </Link>
          <Link
            to="Faq"
            smooth={true}
            duration={500}
            className="cursor-pointer"
          >
            FAQ
          </Link>
        <div  onClick={openModal}>
        <Button label="Log In"  />
        </div>
        </div>

        {/* Mobile Hamburger Icon */}
        <div className="flex md:hidden z-50 relative" onClick={toggleMenu}>
          <img src={isMenuOpen ? CrossSy : hamburger} alt="menu toggle" />
        </div>
      </div>

      {/* Mobile Slide-Out Menu */}
      <div
        className={`fixed top-0 left-0 h-full bg-white text-black transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        } w-full z-40`}
      >
        <div className="mt-20 p-6 text-lg flex flex-col h-[80vh]">
          {/* Navigation Links */}
          <div className="space-y-4">
            <Link
              to="Feature"
              smooth={true}
              duration={500}
              className="cursor-pointer block border-b pb-4"
              onClick={() => setIsMenuOpen(false)}
            >
              Feature
            </Link>
            <Link
              to="Faq"
              smooth={true}
              duration={500}
              className="cursor-pointer block border-b pb-4"
              onClick={() => setIsMenuOpen(false)}
            >
              FAQ
            </Link>
            <Link
              to="Faq"
              smooth={true}
              duration={500}
              className="cursor-pointer block border-b pb-4"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </div>

          <div className="mt-auto">
            <Button label="Log In" onClick={() => setIsMenuOpen(false)} />
            <div className="flex justify-between items-center text-[14px] leading-[20px] font-normal pt-4">
              <div>© {new Date().getFullYear()} — Copyright</div>
              <div>Privacy</div>
            </div>
            
          </div>
        </div>
      </div>
      {loginModel && (
        <LoginForm isModalVisible={loginModel} onModalClose={closeModal} />
      )}

    </div>
  );
};

export default Navbar;
