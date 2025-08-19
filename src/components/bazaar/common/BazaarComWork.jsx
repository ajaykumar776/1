  import React from 'react';
  import bgBuyer from "assets/images/bazaar/bgBuyer.png";
  import services from 'assets/icons/Services.svg';
  import preference from 'assets/icons/preferenceIcon.svg';
  import vaiAppoinment from 'assets/icons/vaiAppoinment.svg'
  import fanliseIcon from 'assets/icons/fanilise.svg'

  const BazaarComWork = ({type}) => {


    let title, description, cardData;

    if (type === "seller") {
      title = "How does Bazaar work for a seller ";
      description =
        "Sell your services and products, expanding your reach and driving business growth to successfully attain your business goals";
      cardData = [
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
    } else if (type === "buyer") {
      title = "How does Bazaar work for a buyer";
      description =
        "Find services and products tailored to meet the unique needs of your business and achieve your goals";
      cardData = [
        {
          id: 1,
          iconBg: "bg-red-300",
          title: "1. Search and find for a service/ product easily",
          description:
            "Explore our wide range of offerings to discover what you need for your business",
        },
        {
          id: 2,
          iconBg: "bg-blue-300",
          title: "2. Make an enquiry with the seller",
          description:
            "Make an inquiry directly with the seller to know more about the product or service",
        },
        {
          id: 3,
          iconBg: "bg-green-300",
          title: "3. Connect & chat with sellers via appointments",
          description:
            "Connect with sellers via appointments to discuss your requirements in detail",
        },
        {
          id: 4,
          iconBg: "bg-yellow-300",
          title: "4. Finalise and close deal",
          description:
            "Close the deal and get started on getting the best services and products to grow your business",
        },
      ];
    }


    // Corrected Icon array with proper syntax
    const Icons = [services, preference ,vaiAppoinment ,fanliseIcon ];

    return (
      <div className="relative my-7 md:my-14">
        {/* Background Image */}
        <div className="absolute top-0 left-0">
          <img
            src={bgBuyer}
            alt="bgBuyer"
            className="object-cover w-full h-[200px] md:h-full"
          />
        </div>

        {/* Content */}
        <div className="relative pt-5">
          {/* Title and Description */}
          <div className="py-5">
            <h1 className="text-xl xl:text-2xl font-semibold">
              {title}
            </h1>
            <p className="hidden md:inline text-[14px] xl:text-base mt-2 font-normal">
              {description}
            </p>
          </div>

          {/* Cards Section */}
    
            <div className="flex  gap-3 mx-auto w-[95%] scrollbar-hide overflow-x-scroll">
              {cardData?.map((card, index) => (
                <div
                  key={card.id}
                  className="bg-white min-w-[280px]  border rounded-xl p-4 xl:p-7 flex flex-col items-start justify-between space-y-5"
                >
                  <img 
                    src={Icons[index % Icons.length]} 
                    alt={`icon-${index}`} 
                    className="w-10 h-10 object-contain "
                  />

                  <div className="text-[14px] xl:text-base font-semibold leading-[135%] text-left">
                    {card.title}
                  </div>

                  <div className="text-[#3D3D3D] text-[10px] xl:text-[12px] text-left">
                    {card.description}
                  </div>
                </div>
              ))}
            </div>



        </div>
      </div>
    );
  };

  export default BazaarComWork;
