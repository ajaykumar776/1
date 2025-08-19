import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import cx from "classnames";
import { BUILD_VERSION } from "../../buildVersion.js";
import logoAone from "../../assets/logoAone.svg";
import { baseSidebarLinks } from "../../constants/sidebarRoutes.js";
import { useSelector } from "react-redux";
import { PaceIcon } from "assets/homeIcons/iconSetup.js";
import { useModal } from "hooks/Modal.jsx";
// import WelcomeProficorn from "components/proficorn/WelcomeProficorn.jsx";
import proficornImg from "../../assets/images/Proficorn.svg";
import LogoutPopup from "components/shared/LogoutPopup.jsx";
import logoutIcon from "assets/icons/LogoutImg.svg";
import { ProforconPopupExciting, ProficornPopup } from "components/eventRegistrations/ProficornPopup.jsx";

const Sidebar = ({ blur = false }) => {
  // console.log("Sidebar rendered with blur:", blur);
  const { auth } = useSelector((state) => state.app);
  // const isMba = auth.user?.program_type?.type === "MBA";
  const isMba = auth.user?.my_mba_status === "yes";

  // siva need to change
  const proficon = auth.user?.isProficorn || false;

  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarLinks, setSidebarLinks] = useState(baseSidebarLinks()); // <-- show base links immediately
  const [isLoading, setIsLoading] = useState(true); // <-- add loading

  useEffect(() => {
    // TODO: remove this and restructure this in the State level
    const fetchEventsAndUpdateLinks = async () => {
      try {
        let updatedLinks = [...baseSidebarLinks()];

        // const { response } = await getAllEvents({});
        // const paceEvents = response?.events?.filter(event => event.eventType === "PACE");
        // const mmpEvents = response?.events?.filter(event => event.eventType === "MMP");

        const isSecondaryPerson =
          auth?.user?.bubble_ref_data?.["isSecondaryPerson"] || auth?.user?.isSecondaryUser;
        if (isSecondaryPerson) {
          updatedLinks = updatedLinks.filter((u) => u.name === "Growth");
        }

        if (auth?.EventAccess?.includes("PACE")) {
          updatedLinks.push({
            order: 6,
            paths: ["/event"],
            name: "PACE Program",
            icon: PaceIcon,
          });
        }
        if (auth?.EventAccess?.includes("MMP")) {
          updatedLinks.push({
            order: 7,
            paths: ["/mmp-event" ,'/mmp-event/mba'],
            name: "MMP Program",
            icon: PaceIcon,
          });
        }
        if (auth?.EventAccess?.includes("BMA")) {
          updatedLinks.push({
            order: 7,
            paths: ["/bma-event"],
            name: "BMA Program",
            icon: PaceIcon,
          });
        }
        if (auth?.EventAccess?.includes("OLI")) {
          updatedLinks.push({
            order: 7,
            paths: ["/oli-event"],
            name: "OLI Program",
            icon: PaceIcon,
          });
        }
        if (auth?.EventAccess?.includes("TPP")) {
          updatedLinks.push({
            order: 7,
            paths: ["/tpp-event"],
            name: "TPP Program",
            icon: PaceIcon,
          });
        }

          if (auth?.EventAccess?.includes("MMA")) {
          updatedLinks.push({
            order: 7,
            paths: ["/mma-event"],
            name: "MMA Program",
            icon: PaceIcon,
          });
        }
            if (auth?.EventAccess?.includes("PMP")) {
          updatedLinks.push({
            order: 7,
            paths: ["/pmp-event"],
            name: "PMP Program",
            icon: PaceIcon,
          });
        }

        if (isMba) {
          updatedLinks.push({
            order: 3,
            paths: ["/mymba/home"],
            name: "My MBA",
            icon: PaceIcon,
            toNewtab:
              "https://www.qloneapp.com/home?Native=Yes&id={email_id}&menu=Ops%20Home&panel=Operation",
            // toNewtab: "https://www.qloneapp.com/version-test/home?Native=Yes&id={email_id}&menu=Ops%20Home&panel=Operation"
          });
        }

        // if (proficon) {
        //   updatedLinks.push({
        //     order: 14,
        //     paths: ["/proficorn"],
        //     name: "Proficorn",
        //     img: (
        //       <img
        //         src={proficornImg}
        //         alt="Proficorn"
        //         className="w-[24px] h-[24px] object-contain"
        //       />
        //     ),
        //     isNew: true,
        //   });
        // }

        updatedLinks.sort((a, b) => a.order - b.order);

        setSidebarLinks(updatedLinks);
      } catch (error) {
        console.error("Failed to fetch events", error);
      } finally {
        setIsLoading(false); // <-- after fetch done
      }
    };

    fetchEventsAndUpdateLinks();
  }, [auth?.EventAccess, isMba]);

  const [activeLink, setActiveLink] = useState(location.pathname);
  const [activeSidebar, setActiveSidebar] = useState("app");

  useEffect(() => {
    setActiveLink(location.pathname);
    setActiveSidebar(location.pathname.includes("/mymba") ? "mymba" : "app");
  }, [location.pathname]);

  const handleNavigate = (link) => {
    if (link.paths) {
      const path = link.paths[0];
      setActiveLink(path);
      navigate(path);
    }
  };

 const isActive = (linkPaths) => {
    return linkPaths?.some((path) => activeLink?.startsWith(path));
  };

  const { openModal, closeModal } = useModal();
  const handleOpenModal = () => {

    //  openModal("Event Attendance", <ProficornPopup closeModal={closeModal} />, {
   openModal("Event Attendance", <ProforconPopupExciting closeModal={closeModal} />, {
        size: " w-full m-4 md:w-[600px] lg:w-[892px] !rounded-3xl overflow-hidden",
        mode: "modal",
        header: false,
      });
  };

  const handleLogoutModal = () => {
    openModal("My Modal Title", <LogoutPopup closeModal={closeModal} />, {
      size: "w-[400px]",
      mode: "modal",
      header: false,
    });
  };

  return (
    <div className="bg-white text-black border-r border-[#E4E7EB] h-screen sticky top-0 pl-2 xl:pl-5 pr-3 py-3 flex flex-col justify-between overflow-y-auto scrollbar-hide z-30  select-none">
      {/* Logo */}
      <div className="w-full pb-4 mb-4 relative z-40">
        <div className="flex items-center gap-3">
          {location.pathname !== "/home" ? (
            <div
              onClick={() => {
                if (blur) return;
                navigate("/home");
              }}
              className="cursor-pointer"
            >
              <img
                src="https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/logoAone.svg"
                alt="logoAone"
                className="pl-5"
              />
            </div>
          ) : (
            <div
              onClick={() =>
                document
                  .getElementById("PostsMainContent")
                  ?.scrollTo({ top: 0, behavior: "smooth" })
              }
              className="cursor-pointer"
            >
              <img src={logoAone} alt="logoAone" className="pl-5" />
            </div>
          )}
          {/* <img src={logoAone} alt="logoAone" className="pl-5" /> */}
          {/* !userEmail?.includes('quantumleap.co.in') */}
          {process.env.REACT_APP_ENVIRONMENT != "PRODUCTION" && (
            <span className="bg-[#F2F4F7] text-[#333333] px-2 py-[2px] rounded-full text-[10px] font-bold">
              {BUILD_VERSION}
            </span>
          )}
        </div>
        {activeSidebar === "mymba" ? <div className="mt-2"> MY MBA</div> : ""}
      </div>

      {/* Sidebar Links */}
      <div className="flex-1">
        <div className="space-y-2 ">
        {sidebarLinks.map((link, index) => {
          const Icon = link.icon;
          const isHidden =
            (activeSidebar === "app" && link.sidebar === "mymba") ||
            (activeSidebar === "mymba" && link.sidebar !== "mymba");

          return (
            <div
              key={index}
              className={cx("flex items-center px-4 py-3 rounded-lg mr-2 ", {
                hidden: isHidden,
                "!bg-[#F5F5F5]": isActive(link.paths),
                "!blur-sm pointer-events-none":
                  blur &&
                  !isActive(link.paths) &&
                  !auth?.user?.bubble_ref_data?.["isSecondaryPerson"],
              })}
              onClick={() => {
                if (link.toNewtab) {
                  const emailId = auth?.user?.email;
                  const newTabUrl = link.toNewtab.replace(
                    "{email_id}",
                    emailId
                  );
                  window.open(newTabUrl, "_self");
                } else {
                  handleNavigate(link);
                }
              }}
            >
              {Icon && <Icon isActive={() => isActive(link?.paths)} />}
              {link?.img && (
                <img
                  src={proficornImg}
                  alt="Proficorn"
                  className="w-[24px] h-[24px] object-contain"
                />
              )}
              <span
                className={cx(
                  "ml-3 text-[16px] leading-[24px] text-[#646259] font-normal cursor-pointer",
                  { "!text-[#141414] !font-extrabold": isActive(link.paths) }
                )}
              >
                {link.name}
              </span>
              {link.isNew && (
                <span className="bg-[#000000] rounded-full text-white h-[27px] px-2 text-[10px] font-semibold flex items-center justify-center ml-2 gap-x-1">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M3.75014 1.875C3.81804 1.87501 3.88409 1.89714 3.9383 1.93804C3.9925 1.97894 4.03191 2.03638 4.05056 2.10167L4.38931 3.2875C4.46225 3.54288 4.59908 3.77546 4.78688 3.96326C4.97468 4.15106 5.20726 4.2879 5.46264 4.36083L6.64847 4.69958C6.71372 4.71828 6.77111 4.7577 6.81196 4.8119C6.85282 4.8661 6.87492 4.93213 6.87492 5C6.87492 5.06787 6.85282 5.1339 6.81196 5.1881C6.77111 5.2423 6.71372 5.28173 6.64847 5.30042L5.46264 5.63917C5.20726 5.7121 4.97468 5.84894 4.78688 6.03674C4.59908 6.22454 4.46225 6.45712 4.38931 6.7125L4.05056 7.89833C4.03187 7.96358 3.99244 8.02097 3.93824 8.06182C3.88404 8.10268 3.81801 8.12478 3.75014 8.12478C3.68227 8.12478 3.61624 8.10268 3.56204 8.06182C3.50784 8.02097 3.46842 7.96358 3.44972 7.89833L3.11097 6.7125C3.03804 6.45712 2.90121 6.22454 2.7134 6.03674C2.5256 5.84894 2.29302 5.7121 2.03764 5.63917L0.851808 5.30042C0.78656 5.28173 0.729171 5.2423 0.688317 5.1881C0.647463 5.1339 0.625366 5.06787 0.625366 5C0.625366 4.93213 0.647463 4.8661 0.688317 4.8119C0.729171 4.7577 0.78656 4.71828 0.851808 4.69958L2.03764 4.36083C2.29302 4.2879 2.5256 4.15106 2.7134 3.96326C2.90121 3.77546 3.03804 3.54288 3.11097 3.2875L3.44972 2.10167C3.46837 2.03638 3.50778 1.97894 3.56199 1.93804C3.61619 1.89714 3.68224 1.87501 3.75014 1.875ZM7.50014 0.625C7.56986 0.624961 7.63758 0.648235 7.69255 0.691119C7.74751 0.734004 7.78656 0.794036 7.80348 0.861667L7.91097 1.29333C8.00931 1.685 8.31514 1.99083 8.70681 2.08917L9.13847 2.19667C9.20624 2.21345 9.26643 2.25244 9.30945 2.30742C9.35247 2.36239 9.37584 2.43019 9.37584 2.5C9.37584 2.56981 9.35247 2.63761 9.30945 2.69258C9.26643 2.74756 9.20624 2.78655 9.13847 2.80333L8.70681 2.91083C8.31514 3.00917 8.00931 3.315 7.91097 3.70667L7.80348 4.13833C7.78669 4.20609 7.7477 4.26628 7.69273 4.3093C7.63775 4.35233 7.56995 4.3757 7.50014 4.3757C7.43033 4.3757 7.36253 4.35233 7.30756 4.3093C7.25258 4.26628 7.21359 4.20609 7.19681 4.13833L7.08931 3.70667C7.04123 3.51435 6.94179 3.33871 6.80161 3.19853C6.66143 3.05836 6.4858 2.95891 6.29347 2.91083L5.86181 2.80333C5.79405 2.78655 5.73386 2.74756 5.69084 2.69258C5.64782 2.63761 5.62444 2.56981 5.62444 2.5C5.62444 2.43019 5.64782 2.36239 5.69084 2.30742C5.73386 2.25244 5.79405 2.21345 5.86181 2.19667L6.29347 2.08917C6.4858 2.04109 6.66143 1.94165 6.80161 1.80147C6.94179 1.66129 7.04123 1.48565 7.08931 1.29333L7.19681 0.861667C7.21373 0.794036 7.25277 0.734004 7.30774 0.691119C7.3627 0.648235 7.43043 0.624961 7.50014 0.625ZM6.87514 6.25C6.94077 6.24996 7.00475 6.27059 7.058 6.30896C7.11125 6.34732 7.15107 6.40148 7.17181 6.46375L7.33598 6.95667C7.39848 7.14292 7.54431 7.28958 7.73098 7.35167L8.22389 7.51625C8.28596 7.53709 8.33992 7.5769 8.37814 7.63005C8.41637 7.68321 8.43693 7.74703 8.43693 7.8125C8.43693 7.87797 8.41637 7.94179 8.37814 7.99495C8.33992 8.04811 8.28596 8.08791 8.22389 8.10875L7.73098 8.27333C7.54473 8.33583 7.39806 8.48167 7.33598 8.66833L7.17139 9.16125C7.15055 9.22332 7.11075 9.27728 7.05759 9.3155C7.00443 9.35373 6.94061 9.37429 6.87514 9.37429C6.80967 9.37429 6.74585 9.35373 6.69269 9.3155C6.63954 9.27728 6.59973 9.22332 6.57889 9.16125L6.41431 8.66833C6.38362 8.57637 6.33195 8.4928 6.26339 8.42425C6.19484 8.35569 6.11127 8.30403 6.01931 8.27333L5.52639 8.10875C5.46432 8.08791 5.41037 8.04811 5.37214 7.99495C5.33392 7.94179 5.31335 7.87797 5.31335 7.8125C5.31335 7.74703 5.33392 7.68321 5.37214 7.63005C5.41037 7.5769 5.46432 7.53709 5.52639 7.51625L6.01931 7.35167C6.20556 7.28917 6.35222 7.14333 6.41431 6.95667L6.57889 6.46375C6.59961 6.40155 6.63936 6.34744 6.69253 6.30908C6.7457 6.27072 6.80958 6.25005 6.87514 6.25Z"
                      fill="white"
                    />
                  </svg>
                  NEW
                </span>
              )}
            </div>
          );
        })}

        {/* {prof} */}
       
     
     

      
      </div>

      <div>
         {proficon && (
          <div
            // onClick={handleOpenModal}
            onClick={()=>{
              navigate("/profile#event-registrations");
            }}
            className={cx(
              "flex items-center px-4 py-2.5 hover:bg-gray-100 cursor-pointer   rounded-lg  text-sm text-[#141414] gap-2  mr-2",{
                "bg-gray-100 " : location.pathname === "/proficorn"
              })}
          >
            <img
              src={proficornImg}
              alt="Proficorn"
              className="w-[24px] h-[24px] object-contain"
            />
            <span className="ml-3 text-[16px] leading-[24px] text-[#646259] font-normal ">
              Proficorn
            </span>
            <span className="bg-[#000000] rounded-full text-white h-[27px] w-[58px] text-[10px] font-semibold flex items-center justify-center ml-2 gap-x-1">
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M3.75014 1.875C3.81804 1.87501 3.88409 1.89714 3.9383 1.93804C3.9925 1.97894 4.03191 2.03638 4.05056 2.10167L4.38931 3.2875C4.46225 3.54288 4.59908 3.77546 4.78688 3.96326C4.97468 4.15106 5.20726 4.2879 5.46264 4.36083L6.64847 4.69958C6.71372 4.71828 6.77111 4.7577 6.81196 4.8119C6.85282 4.8661 6.87492 4.93213 6.87492 5C6.87492 5.06787 6.85282 5.1339 6.81196 5.1881C6.77111 5.2423 6.71372 5.28173 6.64847 5.30042L5.46264 5.63917C5.20726 5.7121 4.97468 5.84894 4.78688 6.03674C4.59908 6.22454 4.46225 6.45712 4.38931 6.7125L4.05056 7.89833C4.03187 7.96358 3.99244 8.02097 3.93824 8.06182C3.88404 8.10268 3.81801 8.12478 3.75014 8.12478C3.68227 8.12478 3.61624 8.10268 3.56204 8.06182C3.50784 8.02097 3.46842 7.96358 3.44972 7.89833L3.11097 6.7125C3.03804 6.45712 2.90121 6.22454 2.7134 6.03674C2.5256 5.84894 2.29302 5.7121 2.03764 5.63917L0.851808 5.30042C0.78656 5.28173 0.729171 5.2423 0.688317 5.1881C0.647463 5.1339 0.625366 5.06787 0.625366 5C0.625366 4.93213 0.647463 4.8661 0.688317 4.8119C0.729171 4.7577 0.78656 4.71828 0.851808 4.69958L2.03764 4.36083C2.29302 4.2879 2.5256 4.15106 2.7134 3.96326C2.90121 3.77546 3.03804 3.54288 3.11097 3.2875L3.44972 2.10167C3.46837 2.03638 3.50778 1.97894 3.56199 1.93804C3.61619 1.89714 3.68224 1.87501 3.75014 1.875ZM7.50014 0.625C7.56986 0.624961 7.63758 0.648235 7.69255 0.691119C7.74751 0.734004 7.78656 0.794036 7.80348 0.861667L7.91097 1.29333C8.00931 1.685 8.31514 1.99083 8.70681 2.08917L9.13847 2.19667C9.20624 2.21345 9.26643 2.25244 9.30945 2.30742C9.35247 2.36239 9.37584 2.43019 9.37584 2.5C9.37584 2.56981 9.35247 2.63761 9.30945 2.69258C9.26643 2.74756 9.20624 2.78655 9.13847 2.80333L8.70681 2.91083C8.31514 3.00917 8.00931 3.315 7.91097 3.70667L7.80348 4.13833C7.78669 4.20609 7.7477 4.26628 7.69273 4.3093C7.63775 4.35233 7.56995 4.3757 7.50014 4.3757C7.43033 4.3757 7.36253 4.35233 7.30756 4.3093C7.25258 4.26628 7.21359 4.20609 7.19681 4.13833L7.08931 3.70667C7.04123 3.51435 6.94179 3.33871 6.80161 3.19853C6.66143 3.05836 6.4858 2.95891 6.29347 2.91083L5.86181 2.80333C5.79405 2.78655 5.73386 2.74756 5.69084 2.69258C5.64782 2.63761 5.62444 2.56981 5.62444 2.5C5.62444 2.43019 5.64782 2.36239 5.69084 2.30742C5.73386 2.25244 5.79405 2.21345 5.86181 2.19667L6.29347 2.08917C6.4858 2.04109 6.66143 1.94165 6.80161 1.80147C6.94179 1.66129 7.04123 1.48565 7.08931 1.29333L7.19681 0.861667C7.21373 0.794036 7.25277 0.734004 7.30774 0.691119C7.3627 0.648235 7.43043 0.624961 7.50014 0.625ZM6.87514 6.25C6.94077 6.24996 7.00475 6.27059 7.058 6.30896C7.11125 6.34732 7.15107 6.40148 7.17181 6.46375L7.33598 6.95667C7.39848 7.14292 7.54431 7.28958 7.73098 7.35167L8.22389 7.51625C8.28596 7.53709 8.33992 7.5769 8.37814 7.63005C8.41637 7.68321 8.43693 7.74703 8.43693 7.8125C8.43693 7.87797 8.41637 7.94179 8.37814 7.99495C8.33992 8.04811 8.28596 8.08791 8.22389 8.10875L7.73098 8.27333C7.54473 8.33583 7.39806 8.48167 7.33598 8.66833L7.17139 9.16125C7.15055 9.22332 7.11075 9.27728 7.05759 9.3155C7.00443 9.35373 6.94061 9.37429 6.87514 9.37429C6.80967 9.37429 6.74585 9.35373 6.69269 9.3155C6.63954 9.27728 6.59973 9.22332 6.57889 9.16125L6.41431 8.66833C6.38362 8.57637 6.33195 8.4928 6.26339 8.42425C6.19484 8.35569 6.11127 8.30403 6.01931 8.27333L5.52639 8.10875C5.46432 8.08791 5.41037 8.04811 5.37214 7.99495C5.33392 7.94179 5.31335 7.87797 5.31335 7.8125C5.31335 7.74703 5.33392 7.68321 5.37214 7.63005C5.41037 7.5769 5.46432 7.53709 5.52639 7.51625L6.01931 7.35167C6.20556 7.28917 6.35222 7.14333 6.41431 6.95667L6.57889 6.46375C6.59961 6.40155 6.63936 6.34744 6.69253 6.30908C6.7457 6.27072 6.80958 6.25005 6.87514 6.25Z"
                  fill="white"
                />
              </svg>
              NEW
            </span>
          </div>
        )} 
      </div>


      </div>

      {blur && (
        <div
          onClick={handleLogoutModal}
          className="flex items-center justify-start gap-x-3 px-4 py-3 rounded-lg cursor-pointer border hover:bg-[#F5F5F5] transition-colors duration-200"
        >
          <img src={logoutIcon} alt="logoutIcon" />
          Logout
        </div>
      )}

      {/* Loading Spinner */}

      {isLoading && (
        <div className="text-center py-4">
          <span className="text-sm text-gray-500">sdfs</span>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
