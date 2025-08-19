import React, { useState } from "react";
import DownArrow from "assets/IconComponents/DownArrow";
import emailIcon from "assets/icons/email.svg";
import termsCom from "assets/icons/termsCon.svg";
import privacyIcon from "assets/icons/privacyIcon.svg";
import cx from "classnames";

import GreenCheckIcon from "assets/icons/greenCheck.svg"

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState(0);

  const companyDetails = [
    // {
    //   label: "Company Email",
    //   icon: emailIcon,
    //   content: <EmailChange />,
    // },
    {
      label: "Terms and Conditions",
      icon: termsCom,
      content: <TermsAndConditions />,
    },
    {
      label: "Privacy Policy",
      icon: privacyIcon,
      content: <PrivacyPolicy />,
    },
  ];

  return (
    <div className="w-full grid md:grid-cols-12 gap-4">
      {/* Sidebar with tabs */}
      <div className="col-span-12 md:col-span-3 flex flex-col justify-start md:items-center">
        <div className="bg-white rounded-2xl overflow-hidden mt-1">
          {companyDetails.map((item, index) => (
            <div
              key={index}
              onClick={() => setActiveTab(index)}
              className={cx(
                "flex justify-between items-center gap-x-5 px-4 py-2 cursor-pointer bg-white",
                {
                  "!bg-black": activeTab === index,
                }
              )}
            >
              <div className="flex justify-start  items-center gap-x-3">
                <img
                  src={item.icon}
                  alt="companyIcon"
                  className="object-contain full"
                />

                <span
                  className={cx("text-[14px] text-black text-left", {
                    "!text-white": activeTab === index,
                  })}
                >
                  {item.label}
                </span>
              </div>
              <div
                className={cx(
                  "flex justify-center items-center text-[14px] rounded-full",
                  {
                    "border border-white text-white": activeTab === index
                  }
                )}
              >
                {activeTab === index ? (
                  <DownArrow className="text-white -rotate-90 w-5 h-5" />
                ) : (
                  <img src={GreenCheckIcon} alt="✅" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content Section */}
      <div className="col-span-12 md:col-span-9">
        {companyDetails[activeTab].content}
      </div>
    </div>
  );
};

const EmailChange = () => {
  const [updateEmail, setUpdating] = useState(false);

  return (
    <div className="bg-[#FCFCFC] rounded-[16px] overflow-hidden">
      <div className="py-2 bg-[#F1EDE1] flex justify-between items-center px-4">
        <span className="text-[#141414] text-[20px] leading-[40px] font-medium ml-5">
          Change Email
        </span>
        <button
          onClick={() => setUpdating(true)}
          className="bg-[#141414] cursor-pointer text-[#FEFEFE] text-[16px] leading-[20px] font-medium py-2 px-4 mr-4 uppercase rounded-lg"
        >
          Update
        </button>
      </div>

      <form className="p-5 space-y-2 grid grid-cols-3">
        <div className="col-span-3 md:col-span-1 flex justify-start items-start flex-col">
          <div className="pl-10 pt-10 space-y-3">
            <h1 className="text-base leading-[100%] font-medium">
              Update Email
            </h1>
            <p className="w-[70%] text-[14px] font-light">
              Manage your email to make sure it is safe.
            </p>
          </div>
        </div>
        <div className="col-span-3 md:col-span-2 space-y-10 py-10">
          <div className="space-y-3">
            <label className="text-[15px] leading-[20px] font-medium text-[#141414]">
              Current Email ID
            </label>
            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-full h-[38px] bg-[#FAFAFA] border border-[#4B556333] text-[15px] py-1 px-3 focus:outline-none focus:ring-1 focus:ring-[#4B5563] rounded-[5px]"
            />
          </div>
          {updateEmail && (
            <div className="space-y-3">
              <label className="text-[15px] leading-[20px] font-medium text-[#141414]">
                New Email ID
              </label>
              <input
                type="email"
                placeholder="Enter Your New Email"
                className="w-full h-[38px] bg-[#FAFAFA] border border-[#4B556333] text-[15px] py-1 px-3 focus:outline-none focus:ring-1 focus:ring-[#4B5563] rounded-[5px]"
              />
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

const TermsAndConditions = () => (
  <div className="bg-[#FCFCFC] rounded-[16px] overflow-hidden">
    <div className="py-2 bg-[#F1EDE1] flex justify-between items-center px-4">
      <span className="text-[#141414] text-[20px] leading-[40px] font-medium">
        Terms and Conditions
      </span>
    </div>
    <div className="p-4 space-y-2">
      <div className="text-[18px] font-medium">Effective Date : 28/02/2024</div>

      <div>
        <div className="text-base font-semibold">1. Introduction </div>
        <p className=" text-[14px] font-normal mt-2">
          Welcome to "QLOne". We are committed to respecting and protecting the
          privacy of our users. This Privacy Policy outlines our practices
          concerning the collection, use, and sharing of your personal and
          business data.
        </p>
      </div>
      <div>
        <div className="text-base font-semibold">2. Acceptance of Terms </div>
        <p className=" text-[14px] font-normal mt-2">
          By accessing or using QLOne, you agree to be bound by these Terms and
          Conditions
        </p>
      </div>
      <div>
        <div className="text-base font-semibold">
          3. Registration and Account
        </div>
        <p className=" text-[14px] font-normal mt-2">
          You agree to provide accurate, current, and complete information
          during the registration process and to update that timely.
        </p>
      </div>
      <div>
        <div className="text-base font-semibold">4. Use of the Service</div>
        <p className=" text-[14px] font-normal mt-2">
          QLOne provides various services
        </p>

        <ul className="pl-10 space-y-2 mt-2 ">
          <li>
            <span className="font-semibold">1. Growth</span>
            <ul className="pl-10 space-y-2 text-[14px]">
              <li>
                1. Access and Usage: Users are granted access to a library of
                business coaching videos. Usage is intended solely for the
                registered user and is not transferable
              </li>
              <li>
                2. Intellectual Property: All video and document content is the
                property of QLOne or its content providers and is protected by
                intellectual property laws. Redistribution or reproduction of
                any part of the videos in any form is prohibited.
              </li>
              <li>
                3.Liability: QLOne is not liable for any decisions made based on
                the information provided in these videos
              </li>
            </ul>
          </li>

          <li>
            <span className="font-semibold">Connext</span>
            <ul className="pl-10 space-y-2 text-[14px]">
              <li>
                1. User Conduct: Users must engage respectfully with others,
                refraining from abusive language, harassment, and other
                inappropriate behaviour.
              </li>
              <li>
                2. Content Restrictions: Promotion of products or services,
                spamming, and posting of illegal content are strictly
                prohibited.
              </li>
              <li>
                3. Rules: Be nice and respectful, No inappropriate/ sexual /
                violent content or comments, No Spamming, No personal
                information sharing.
              </li>
              <li>
                4. Content Ownership: Users retain ownership of their content
                but grant QLOne a licence to use, reproduce, modify, and display
                the content within the app.
              </li>
              <li>
                5. Moderation: QLOne reserves the right to monitor and remove
                any content that violates these terms.
              </li>
            </ul>
          </li>
          <li>
            <span className="font-semibold">3.Bazaar</span>
            <ul className="pl-10 space-y-2 text-[14px]">
              <li>
                1. Usage: The marketplace is intended for business owners to
                connect with sellers. It should not be used for personal
                transactions.
              </li>
              <li>
                2.Transactions and Liability: QLOne is not a party to
                transactions and bears no responsibility for any issues arising
                from transactions between users.
              </li>
              <li>
                3.Seller Guidelines: Sellers are responsible for ensuring their
                listings comply with all applicable laws and regulations.
              </li>
            </ul>
          </li>
          <li>
            <span className="font-semibold">4.Resources</span>
            <ul className="pl-10 space-y-2 text-[14px]">
              <li>
                1.Access: Registered users have access to various business
                resources, such as articles, templates, and tools
              </li>
            </ul>
          </li>
          <li>
            <span className="font-semibold">5.Experience</span>
            <ul className="pl-10 space-y-2 text-[14px]">
              <li>
                1.Enrollment and Participation: Users may enrol in special
                programs like Breakthrough Life and Proficorn, subject to
                additional terms and fees.
              </li>
              <li>
                2.Cancellation Policy: Details regarding cancellation, refunds,
                and rescheduling will be governed by specific terms provided at
                the time of enrollment
              </li>
            </ul>
          </li>
          <li>
            <span className="font-semibold">6.Magazine</span>
            <ul className="pl-10 space-y-2 text-[14px]">
              <li>
                1.Access and Use: Users have access to business-related
                articles. These articles are for personal use only and may not
                be reproduced or distributed
              </li>
              <li>
                2.Intellectual Property: All content in the magazine is owned by
                QLOne or its licensors and is protected under intellectual
                property laws
              </li>
            </ul>
          </li>
          <li>
            <span className="font-semibold">
              7. General provisions applicable to all features
            </span>
            <ul className="pl-10 space-y-2 text-[14px]">
              <li>
                1.Changes to Features: QLOne reserves the right to modify,
                suspend, or discontinue any feature at any time without notice
              </li>
              <li>
                2.User Responsibility: Users are responsible for their actions
                within each feature and agree to indemnify QLOne against any
                claims or damages resulting from their use of the app.
              </li>
              <li>
                {" "}
                3.Governing Law: These terms are governed by the laws of India,
                and any disputes arising from them will be subject to the
                jurisdiction of the courts of Bengaluru, Karnataka.
              </li>
            </ul>
          </li>
        </ul>
        <p className=" text-[14px] font-normal mt-2">
          You agree to use these services in compliance with all applicable laws
          and regulations and not to engage in conduct that is harmful,
          offensive, or otherwise detrimental to other users or the service.
        </p>
      </div>
      <div>
        <div className="text-base font-semibold">5. Intellectual Property</div>
        <p className=" text-[14px] font-normal mt-2">
          The content on QLOne, including text, graphics, images, and other
          material, is the exclusive property of QLOne and its licensors. No
          material from the service may be copied, reproduced, republished,
          uploaded, posted, transmitted, or distributed without our written
          permission.
        </p>
      </div>

      <div>
        <div className="text-base font-semibold">
          6. Privacy and Data Protection
        </div>
        <p className=" text-[14px] font-normal mt-2">
          Your privacy is important to us. Our Privacy Policy outlines how we
          collect, use, protect, and disclose information and data when you use
          QLOne. By using the service, you agree to the collection and use of
          information in accordance with our Privacy Policy.
        </p>
      </div>
      <div>
        <div className="text-base font-semibold">7. User-Generated Content</div>
        <p className=" text-[14px] font-normal mt-2">
          Users may post content in community features like Connext. You are
          solely responsible for the content you post and agree not to post
          anything illegal, offensive, or harmful. QLOne reserves the right to
          remove any content that violates these terms.
        </p>
      </div>
      <div>
        <div className="text-base font-semibold">
          8. Disclaimers and Limitation of Liability
        </div>
        <p className=" text-[14px] font-normal mt-2">
          QLOne is provided on an "as is" basis without warranties of any kind.
          We do not guarantee the accuracy, completeness, or usefulness of the
          service and are not responsible for any errors or omissions or for the
          results obtained from the use of this service.
        </p>
      </div>
      <div>
        <div className="text-base font-semibold">9. Termination</div>
        {/* you can't write div inside p */}
        <p className="text-[14px] font-normal mt-2">
          We may terminate or suspend your account and bar access to the service
          immediately, without prior notice or liability, for any reason
          whatsoever, including, without limitation, if you breach the Terms and
          Conditions.
        </p>

        <div className="text-[14px] font-normal mt-2">
          These Terms shall be governed by and construed in accordance with the
          laws of India, without regard to its conflict of law provisions.
        </div>

        <div className="text-[14px] font-normal mt-2">
          We reserve the right, at our sole discretion, to modify or replace these
          Terms at any time. By continuing to access or use our service after any
          revisions become effective, you agree to be bound by the revised terms.
        </div>

      </div>
      <div>
        <div className="text-base font-semibold">12. Contact Us</div>
        <p className=" text-[14px] font-normal mt-2">
          For any questions about these Terms, please contact us:
        </p>
        <ul className="list-disc  text-[14px] pl-10 mt-4">
          <li>Phone: +91- 7969798400 (Mon-Fri, 10:30 am to 5:00 pm IST)</li>
          <li>Email: support@quantumleap.co.in</li>
          <li>
            Address: 86, Shubhodaya, 3rd Floor, Railway Parallel Road, Kumara
            Park West, Seshadripuram, Bengaluru, Karnataka 560020
          </li>
        </ul>
      </div>
    </div>
  </div>
);

const PrivacyPolicy = () => (
  <div className="bg-[#FCFCFC] rounded-[16px] overflow-hidden">
    <div className="py-2 bg-[#F1EDE1] flex justify-between items-center px-4">
      <span className="text-[#141414] text-[20px] leading-[40px] font-medium ">
        Privacy Policy
      </span>
    </div>
    <div className="p-4 space-y-2">
      <div className="text-[18px] font-medium">Effective Date : 28/02/2024</div>

      <div>
        <div className="text-base font-semibold">1. Introduction </div>
        <p className=" text-[14px] font-normal mt-2">
          Welcome to "QLOne". We are committed to respecting and protecting the
          privacy of our users. This Privacy Policy outlines our practices
          concerning the collection, use, and sharing of your personal and
          business data.
        </p>
      </div>
      <div>
        <div className="text-base font-semibold">2. Data Collection </div>

        <ul className="text-[14px]">
          <li> We collect the following types of information:</li>
          <li>
            {" "}
            Personal Identification Information: Name, date of birth, phone
            number, email address.
          </li>
          <li>
            Business Information: Company name, logo, establishment date,
            website, GST number, address, nature of business,{" "}
          </li>
          <li>
            business type, registration type, industry, sub-industry, annual
            revenue, profitability, and team size.
          </li>
        </ul>
      </div>
      <div>
        <div className="text-base font-semibold">3. Use of Data </div>
        <ul className="text-[14px]">
          <li> Your data is used for the following purposes:</li>

          <li> To provide a tailored and enhanced user experience.</li>
          <li>For business analytics and strategic development. </li>
          <li>
            To communicate with you regarding support, services, and updates.{" "}
          </li>
          <li>To ensure the security and integrity of our service.</li>
          <li>For compliance with legal obligations.</li>
        </ul>
      </div>
      <div>
        <div className="text-base font-semibold">
          4. Data Sharing and Disclosure{" "}
        </div>
        <ul className="text-[14px]">
          <li> We share your data with the following third-party services:</li>
          <li>
            {" "}
            Microsoft Clarity and Google Analytics for analytics purposes.
          </li>
          <li>
            Flusk for ensuring security and optimal performance of our app. Your
            data is not shared with third parties for advertising purposes.{" "}
          </li>
          <li>
            {" "}
            We may utilise email and WhatsApp messages for communication
            purposes from our end
          </li>
        </ul>
      </div>
      <div>
        <div className="text-base font-semibold">
          5. User Rights and Access{" "}
        </div>
        <p className=" text-[14px] font-normal mt-2">
          You have the right to access and edit your personal and business
          information through our platform. For any data that cannot be edited
          directly, such as your email address, please contact us for
          assistance.
        </p>
      </div>
      <div>
        <div className="text-base font-semibold">
          6. Data Retention and Security{" "}
        </div>
        <p className=" text-[14px] font-normal mt-2">
          We retain your data as long as your account remains active. We follow
          industry standards data protection to protect your personal data from
          unauthorised access and breaches.
        </p>
      </div>
      <div>
        <div className="text-base font-semibold">
          7. Compliance with Legal Obligations{" "}
        </div>
        <p className=" text-[14px] font-normal mt-2">
          We adhere to the provisions of the Information Technology Act, 2000,
          and the Information Technology Rules, 2011. We are also committed to
          aligning our practices with the upcoming Personal Data Protection
          Bill.
        </p>
      </div>
      <div>
        <div className="text-base font-semibold">8. Contact Information</div>

        <ul>
          <li>
            For any questions or concerns about this Privacy Policy or our data
            practices, please contact us at:
          </li>
          <li> Phone: +91- 7969798400 (Mon-Fri, 10:30 am to 5:00 pm IST) </li>
          <li>Email: support@quantumleap.co.in </li>
          <li>
            Address: 86, Shubhodaya, 3rd Floor, Railway Parallel Road, Kumara
            Park West, Seshadripuram, Bengaluru, Karnataka 560020{" "}
          </li>
        </ul>
      </div>
      <div>
        <div className="text-base font-semibold">
          Changes to This Privacy Policy
        </div>
        <p className=" text-[14px] font-normal mt-2">
          We reserve the right to modify this privacy policy at any time, so
          please review it frequently. Changes and clarifications will take
          effect immediately upon their posting on the website.
        </p>
      </div>
    </div>
  </div>
);

export default SettingsPage;
