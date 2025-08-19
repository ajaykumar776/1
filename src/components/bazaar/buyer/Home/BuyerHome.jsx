import React, { useEffect, useState } from "react";
import BecomeSeller from "../../seller/BecomeSeller";
import CoverPageBazaar from "./CoverPageBazaar";
import Discoverbazaar from "./Discoverbazaar";
import AskedQuestions from "./AskedQuestions";
import {
  checkBuyerPendingOrder,
  getAllServicesBySellerType,
} from "services/bazaarApi";
import { useSelector } from "react-redux";

const faqData = [
  {
    question: " What is the role of a Seller on the Bazaar feature?",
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

const BuyerHome = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    auth: { user: c_user },
  } = useSelector((state) => state.app);
  const UserType = c_user?.program_type?.type;

  const [appointmentData, setAppointmentData] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await checkBuyerPendingOrder();
        const servicesRes = await getAllServicesBySellerType({ type: "seller" });
        setServices(servicesRes?.response?.data || []);
        setAppointmentData(res.response.data);
        if (res?.response?.data) {
          setIsModalOpen(true);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="bg-white">
      <div className="max-w-[1220px] mx-auto font-inter overflow-y-scroll">
        <div>
          <CoverPageBazaar />

          {UserType === "MBA" && services.length === 0 && <BecomeSeller />}

          <Discoverbazaar />
          <div className="mt-5">
            <AskedQuestions data={faqData} />
          </div>
        </div>
      </div>
      {/* {isModalOpen && <FeedBackModal onClose={() =>setIsModalOpen(false)} isOpen={isModalOpen} data={appointmentData} /> } */}
    </div>
  );
};

export default BuyerHome;
