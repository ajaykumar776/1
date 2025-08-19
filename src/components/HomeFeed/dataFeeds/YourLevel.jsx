import DownArrow from "assets/IconComponents/DownArrow";
import React, { useEffect, useState } from "react";
import cx from "classnames";
import {
  ActionTakerIcon,
  ActiveIcon,
  AchieverIcon,
  AcceleratorIcon,
} from "../../../assets/IconComponents/ProfileIcon";
import { useDispatch, useSelector } from "react-redux";
import { getMyProfile } from "@feature/slice/appSlice";

const userIcon = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/userIcon.svg";

const YourLevel = () => {
  const dispatch = useDispatch();
  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);
  useEffect(() => {
    if (c_user === null) {
      dispatch(getMyProfile());
    }
  });
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen((prevIsOpen) => !prevIsOpen);
  };

  const UserType = c_user ? c_user?.program_type?.type : "";

   const levelData = [
      {
        icon: ActiveIcon,
        label: "Active",
        gradientFrom: "from-[#BD77F3]",
        gradientTo: "to-[#390C5B]",
        isActive: UserType === "BSW",
        textColor  : "text-[#BC78F2]"
      },
      {
        icon: ActionTakerIcon,
        label: "Action Taker",
        gradientFrom: "from-[#3B8E71]",
        gradientTo: "to-[#3DE5A9]",
        isActive: UserType === "PACE",
        textColor  : "text-[#3DE5A9]"
      },
      {
        icon: AcceleratorIcon,
        label: "Accelerator",
        gradientFrom: "from-[#ACAAAA]",
        gradientTo: "to-[#6E6E6E]",
        isActive: UserType === "GAP",
        textColor  : "text-[#E2D9E9]"
  
      },
      {
        icon: AchieverIcon,
        label: "Achiever",
        gradientFrom: "from-[#EAC66F]",
        gradientTo: "to-[#FFF38F]",
        isActive: UserType === "MBA",
        textColor  : "text-[#EAC66F]"
  
      },
    ];

  return (
    <div>
      {/* Dropdown header */}
      <div
        onClick={handleToggle}
        aria-expanded={isOpen}
        className={cx(
          `relative py-4 w-full flex items-center h-[58px]  justify-between px-3  bg-cover bg-no-repeat border-black`,
          {
            "rounded-t-2xl": isOpen,
            "rounded-2xl": !isOpen,
          }
        )}
        style={{
          background: `
            ${
              UserType === "BSW"
                ? "linear-gradient(90.76deg, #9C2CF3 6.58%, #390C5B 109.66%)"
                : ""
            }
            ${
              UserType === "PACE"
                ? "linear-gradient(93.65deg, #3B8E71 0%, #3DE5A9 103.3%)"
                : ""
            }
            ${
              UserType === "GAP"
                ? "linear-gradient(93.65deg, #ACAAAA 0%, #6E6E6E 58.37%, #ACAAAA 103.3%)"
                : ""
            }
            ${
              UserType === "MBA"
                ? "linear-gradient(90.76deg, #EAC66F 6.58%, #FFF38F 59.77%, #C9A43C 102.54%)"
                : ""
            }
          `,
        }}
      >
        <div className="flex items-center">
          <span
            className={cx("text-[16px] lg:text-[18px] font-normal text-white", {
              "!text-black": UserType === "MBA",
            })}
          >
            You are at{" "}
            <span className="font-semibold">
              “{c_user?.program_type?.label}”
            </span>{" "}
            level !
          </span>
          <img src={userIcon} alt="user_icon" className="mx-3" />
        </div>
        <DownArrow
          size="w-5 h-5"
          color="#ffffff"
          className={cx(
            "text-[#fff] cursor-pointer transition-all duration-300 ease-linear",
            {
              "!rotate-180": isOpen,
              "text-black": UserType === "MBA",
            }
          )}
        />
      </div>

      {/* Dropdown content */}
      <div
        className={cx(
          "transform origin-top transition-all duration-500 ease-linear bg-white shadow-md p-2",
          {
            "scale-y-100 opacity-100 visible": isOpen,
            "scale-y-0 opacity-0 hidden": !isOpen,
          }
        )}
      >
        <div className="grid grid-cols-4 gap-2">
          {levelData.map(
            (
              { icon: Icon, label, gradientFrom, gradientTo, isActive ,textColor },
              index
            ) => (
              <div
                key={index}
                className={cx(
                  "bg-[#444343] border border-[#444343] rounded-[10px] px-3 pt-2  flex flex-col justify-items-start items-start ",
                  {
                    "bg-gradient-to-r  font-medium": isActive,
                    [`${gradientFrom} ${gradientTo}`]: isActive,
                  }
                )}
              >
                <Icon isActive={isActive} />
                <div>
                  <span
                    className={cx(
                      `text-[12px]  font-medium ${textColor} `,
                      { " !text-[#141414] font-medium": isActive }
                    )}
                  >
                    {label}
                  </span>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default YourLevel;
