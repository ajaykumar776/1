import React from "react";
import seller from "../../../assets/images/bazaar/seller.png";
import clockIcon from "../../../assets/icons/clockIcon.svg";
import TipsAdd from "./TipsAdd";
import CartIcon from '../../../assets/icons/cartIcon.svg'
import EditIcon from "assets/IconComponents/eidtIcon";
import classNames from "classnames";

const SellerHome = () => {
  const faqData = [
    {
      question: "What is the role of a Seller on the Bazaar feature?",
      answer:
        "A Seller is a service provider showcasing their services on the platform for potential Buyers.",
    },
    {
      question: "How can I register my services on the platform as a Seller?",
      answer:
        "Sellers can register and showcase their services by creating a profile on the platform, providing details about the services they offer.",
    },
    {
      question:
        "What steps should Sellers take to optimize their profile for visibility?",
      answer:
        "A Seller can enhance their profiles by providing detailed information about their services, including images, pricing, and any relevant certifications or reviews.",
    },
    {
      question: "Is there any cost associated with registering as a Seller?",
      answer: "No, there is no cost for registering as a Seller.",
    },
    {
      question: "Who is a Buyer on the Bazaar feature?",
      answer:
        "A Buyer is a user seeking services from sellers available on the platform.",
    },
    {
      question: "Can a Buyer and a Seller be the same user on the platform?",
      answer:
        "Yes, a user can act as both a Buyer and a Seller depending on the user's needs.",
    },
  ];
  const cardData = [
    {
      id: 1,
      title: "1. Add your service or product on Bazaar",
      description:
        "List your service or product on QL One Bazaar to expand your reach and drive your business",
    },
    {
      id: 2,
      title: "2. Chat with potential buyers",
      description:
        "Chat and respond to customers’ enquiries and generate more leads for your business",
    },
    {
      id: 3,
      title: "3. Connect with buyers via appointments",
      description:
        "Engage with buyers through 1:1 meetings to build strong relationships and drive sales",
    },
    {
      id: 4,
      title: "4. Finalise requirements and close deal",
      description:
        "Finalise requirements with buyers, negotiate terms, and successfully close the deal.",
    },
  ];
  const items = [
    {
      id: 1,
      image: seller,
      title: "Accounting and Tax",
      status: "active",
    },
    {
      id: 2,
      // image: seller,
      title: "Marketing and Sales",
      status: "deactive",
    },
    {
      id: 3,
      image: seller,
      title: "Operations and Logistics",
      status: "draf",
    },
  ];
  const users = [
    {
      id: 1,
      name: "Kishor Krishna",
      location: "Bangalore, Karnataka",
      image: seller,
    },
    {
      id: 2,
      name: "Ananya Sharma",
      location: "Mumbai, Maharashtra",
      image: seller,
    },
  ];
  return (
    <div>
      {/* <BecomeSeller/>
        <BazaarComWork cardData={cardData} title="How does Bazaar work for a seller " description="Sell your services and products, expanding your reach and driving business growth to successfully attain your business goals"/>
        <AskedQuestions faqData={faqData}/> */}

      <UpcomingAppointement />

      <ActiveOrder/>

      <div className="bg-[#F7F7F7]">
        <TipsAdd />
        <div className=" grid  md:grid-cols-2 gap-5  max-w-[1000px] mx-5 md:mx-auto">
          {/* Services */}
          <div className="bg-[#FCFCFC] rounded-2xl">
            <div className="flex justify-between items-center px-4  py-6 border-b border-[#E0E0E0]">
              <span className="text-[#000] text-base md:text-xl  font-semibold leading-[100%]">
                {" "}
                My services
              </span>
              <span className="text-[#0B3CFF] text-[12px] md:text-[14px] font-semibold leading-[100%]">
                {" "}
                VIEW ALL
              </span>
            </div>
            <div className="p-4 space-y-2">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-start items-start gap-5 border-b pb-4"
                >
                  {/* Image Section */}
                  <div className="bg-slate-200 rounded-md w-[125px] md:w-[148px] h-[90px] overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="object-cover w-full h-full"
                    />
                    <div
                      className={classNames(
                        " absolute capitalize top-2 text-[10px] py-0.5  px-2 text-white",
                        {
                          "bg-[#5EC064]": item.status === "active",
                          "bg-[#EB4143]": item.status === "deactive",
                          "bg-[#094ED2]": item.status === "draf",
                        }
                      )}
                    >
                      {item.status}
                    </div>
                  </div>

                  {/* Title and Button */}
                  <div className="space-y-4">
                    <h2 className="text-[#000] text-base md:text-base font-medium leading-[140%]">
                      {item.title}
                    </h2>
                    <button className="flex justify-center items-center border border-[#000] px-2 md:px-5 h-[40px] rounded-lg gap-2">
                      <EditIcon size={15} />
                      <span className=" text-[14px] md:text-base"> Manage</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* request */}
          <div className="bg-[#FCFCFC] rounded-2xl">
            <div className="flex justify-between items-center px-4  py-6 border-b border-[#E0E0E0]">
              <span className="text-[#000] text-base md:text-xl  font-semibold leading-[100%]">
                Enquiry requests
              </span>
              <span className="text-[#0B3CFF] text-[12px] md:text-[14px] font-semibold leading-[100%]">
                {" "}
                VIEW ALL
              </span>
            </div>
            <div className="p-4 space-y-2">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="border border-[#E0E0E0] rounded-lg p-3 flex justify-start items-start gap-4"
                >
                  {/* Profile Image */}
                  <img
                    src={user.image}
                    alt={user.name}
                    className="object-cover w-[40px] h-[40px] rounded-full shrink-0"
                  />

                  {/* User Info */}
                  <div className="text-left space-y-2">
                    <h2 className="text-[14px] md:text-base font-normal leading-[100%]">
                      {user.name}
                    </h2>
                    <p className="text-[#8F8F8F] text-[12px] md:text-[14px] font-normal">
                      {user.location}
                    </p>

                    {/* View Details Button */}
                    <button className="flex justify-center items-center border border-[#000] px-5 h-[35px] rounded-lg gap-2 text-[14px] md:text-base font-medium leading-[100%]">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerHome;

const UpcomingAppointement = () => {
  return (
    <div className="bg-[#FFF7EB] p-5 mb-10 flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="flex justify-start flex-col md:flex-row items-start gap-4 w-full md:w-auto">
        <div className="bg-white rounded-[13px] w-[80px] h-[40px] sm:h-[80px] flex justify-center items-center sm:flex-col">
          <div className="text-[24px] font-bold leading-[100%]">20</div>
          <div className="text-[18px] font-normal leading-[100%]">sep</div>
        </div>
        <div className="flex justify-start items-start flex-col space-y-2 w-full">
          <div className="inline bg-[rgba(255,122,0,0.09)] p-2 rounded-[23px] text-[10px] text-[#FF7A00] leading-[100%]">
            Upcoming Appointment
          </div>

          <div className="flex justify-start items-start gap-4">
            <div className="w-[84px] h-[48px] rounded-lg overflow-hidden">
              <img
                src={seller}
                alt={seller}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="space-y-2 w-full md:w-auto">
              <h2 className="text-base font-semibold leading-[100%]">
                DataDrench Insights(DDI) with PowerBI
              </h2>
              <div className="flex justify-start items-center gap-4">
                <img
                  src={seller}
                  alt={seller}
                  className="object-cover w-[25px] h-[25px] rounded-full shrink-0"
                />
                <h2 className="text-[12px] text-[#666666] font-normal">
                  Harsha Darshan Jaiswal
                </h2>
                <div>
                  <div className="flex justify-start items-center gap-3 border-l pl-2">
                    <img
                      src={clockIcon}
                      alt="clockIcon"
                      className="object-contain"
                    />
                    <span className="text-[12px] text-[#666666] font-normal border-r border-[#EDEDED]">
                      11:45 am
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full md:w-auto">
        <button className="bg-[#000000] text-white w-full md:w-[160px] h-[38px] rounded-lg ">
          Join
        </button>
      </div>
    </div>
  );
};





 
 const ActiveOrder = () => {
   return (
    <div className="bg-[#FFF7EB] p-5 mb-10 flex justify-between items-center ">
      <div className="flex justify-start items-center gap-4">
        <img src={CartIcon} alt="CartIcon" className="bg-[#FF7A0017] p-2 rounded-full"/>
        <div className="text-left space-y-2">
          <h2 className="font-semibold leading-[100%]">You have 3 Active Orders</h2>
          <div className="text-[12px] font-normal">Let us know if you were able to close the deals.</div>
        </div>
      </div>
      <div>
        <button className="bg-[#000000] text-white w-[160px] h-[38px] rounded-lg ">
          View Orders
        </button>
      </div>

    </div>

   )
 }
 

 
