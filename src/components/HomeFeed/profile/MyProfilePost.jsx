import React, {useState } from "react";
import cx from "classnames";
import SavePost from "./SavePost";
import MyPost from '../dataFeeds/MyPost';

const MyProfilePost = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { title: "Saved", content: <SavePost /> },
    { title: "My Post", content: <MyPost /> },
  ];

  return (
    <div className="tab-profile p-2 md:p-5">
      <div className="flex justify-start items-center gap-x-3">
        {tabs.map((tab, index) => (
          <div
            key={index}
            onClick={() => setActiveTab(index)}
            className={cx(
              " py-2 px-4 cursor-pointer text-[#B9B9B9]  border-transparent rounded-full bg-[#FFFFFF] border text-[16px] leading-[20px] font-normal whitespace-nowrap ",
              {
                "!text-[#141414] !font-bold  !bg-[#F7CB57]":
                  activeTab === index,
              }
            )}
          >
            {tab.title}
          </div>
        ))}
      </div>
      <div className="tab-content mt-4 text-left">
        <div>{tabs[activeTab].content}</div>
      </div>
    </div>
  );
};

export default MyProfilePost;
