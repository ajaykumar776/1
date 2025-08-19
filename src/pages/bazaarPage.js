import AskedQuestions from "components/bazaar/buyer/Home/AskedQuestions";
import BecomeSeller from "components/bazaar/seller/BecomeSeller";
import CoverPageBazaar from "components/bazaar/homebazaar/CoverPageBazaar";
import Discoverbazaar from "components/bazaar/buyer/Home/Discoverbazaar";


const BazaarPage = () => {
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

  return (
    <div className="bg-white">
      <div className="max-w-[1220px] mx-auto font-inter">
        <div>
          <CoverPageBazaar />
          <Discoverbazaar />
          <BecomeSeller />
          <AskedQuestions faqData={faqData} />
        </div>
      </div>
    </div>
  );
};

export default BazaarPage;
