import classNames from "classnames";
import React from "react";

const Badge = ({ bgColor, textColor, Icon, title }) => {
  return (
    <div
      className="flex gap-2 justify-center m-3 items-center rounded-md py-1 px-2"
      style={{ background: bgColor }}
    >
      {/* Render the passed Icon */}
      <Icon width={22} height={22} />
      {/* Render the passed title with dynamic text color */}
      <span
        className={classNames(
          "text-[16px] leading-[100%] font-medium hidden md:inline-block"
        )}
        style={{ color: textColor }}
      >
        {title}
      </span>
    </div>
  );
};

export default Badge;
