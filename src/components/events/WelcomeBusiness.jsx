import React from "react";
import ActivityIcon from "../../assets/images/Activity.png";

const WelcomeBusiness = ({ programType = "PACE" }) => {
  const paceitems = [
    {
      id: 1,
      text: "Learn to set Holistic Goals In the following 5 Areas:",
      points: [
        "Financial Goals",
        "Customer Goals",
        "Functional Goals",
        "Team Goals",
        "Learning Goals",
      ],
    },
    {
      id: 2,
      text: "Learn How To Make All Functions (Marketing, Sales, HR, Operations, Accounts etc) Actually Function Efficiently.",
    },
    {
      id: 3,
      text: "Hire The Right People - How To Source Multiple Candidates, How To Evaluate Their Attitude, Skills & Behaviour. Your Quality Of Hiring Goes Through The Roof!",
    },
    {
      id: 4,
      text: "Scientific Appraisal System, Reviewing The Work Of Your Team Members And Giving Them Feedback.",
    },
    {
      id: 5,
      text: "Specific Steps To Grow Your Business - Depending On Where You Are, Rajiv Shows You Specific Steps To Move To The Next Level.",
    },
    {
      id: 6,
      text: "Learn The Elements You Need To Change, To Make Functions Functional.",
    },
  ];

  const Mmpitems = [
    {
      id: 1,
      text: "Learn how to generate consistent leads by implementing numerous hygiene Marketing strategies",
    },
    {
      id: 2,
      text: "Learn how to enhance your visibility, establish credibility and change the game of your business by magnetic Marketing strategies.",
    },
    {
      id: 3,
      text: "Learn to position yourself as an authority and build your brand.",
    },
    {
      id: 4,
      text: "Learn to measure your Marketing activities and get the right return on investment.",
    },
  ];

  const bmaItems = [
    {
      id: 1,
      text: "Clarity of customer focus for the Business",
    },
    {
      id: 2,
      text: "Eliminate unproductive activities in the business",
    },
    {
      id: 3,
      text: "Improve Customer Retention, Customer Loyalty",
    },
    {
      id: 4,
      text: "Clarity of Strategy and Positioning of Product",
    },
  ];

   const oliItems = [
    {
      id: 1,
      text: "Functional: Make your business functions Functional!",
    },
    {
      id: 2,
      text: "Reduce Owner Independency, Action Consistency and Results Efficiency across all business functions!",
    },
    {
      id: 3,
      text: "Learn How to build the foundation of your Business Functions: Create Process, System and Structure!",
    },
    {
      id: 4,
      text: "Build a ‘Scalable’ Business which can grow without you!",
    },
     {
      id: 5,
      text: "Hire the right team - Interview skills and hire the right people.",
    },
      {
      id: 6,
      text: "Identifying and developing leaders and building a high performance team.",
    },
   ]

    const tppItems = [
    {
      id: 1,
      text: " Audience: White-collar team members of business owners enrolled in MBA",
    },
    {
      id: 2,
      text: "Outcome: Align the team with WIN-WIN-WIN principles, business growth, and changes during the coaching journey.",
    },
    {
      id: 3,
      text: "Key Learnings:Clarity: Role, goals, career growth, financial growth, and performance",
    },
    {
      id: 4,
      text: "Capability: Competence iceberg (Skill, Knowledge, Self-Image, Motive, and Traits) and its impact on development",
    },
       {
      id: 5,
      text: "Culture: Balancing results vs. relationships, the culture pyramid, and their role in building a high-performance culture",
    },
  ];

   const mmaItems = [
    {
      id: 1,
      text: "Build a Profitable and Scalable Business Model by designing your Customer Focus, Product Strategy and Financial Model for Profitability.",
    },
    {
      id: 2,
      text: "Learn skills and build relevant online and offline hygienic marketing strategies for your business growth (B2B, B2C, B2Ch).",
    },
    {
      id: 3,
      text: "Get templates for Reporting and Marketing Calendar for consistency along with clarity on how to identify the right freelancers and marketing agencies.",
    },
   
    
  
    
  ];


   const pmpItems =[

    {
      id : 1,
      text : "Run more effective and outcome-oriented meetings that save time and drive clarity."
    },
     {
      id : 2,
      text : "Review and improve team performance through regular feedback, clear metrics, and aligned goals."
    },
     {
      id : 3,
      text : "Use practical conflict resolution tools to minimize drama and manage team conflicts constructively."
    },
     {
      id : 4,
      text : "Apply simple, actionable productivity techniques to improve daily efficiency and focus."
    },
     {
      id : 5,
      text :"Strengthen team collaboration by building internal networks and fostering a culture of support and shared ownership."
    }
    

   ]


  const contentMap = {
    PACE: {
      // title: "The Business P.A.C.E Program",
      items: paceitems,
    },
    MMP: {
      title: " Marketing Mastery Program",
      items: Mmpitems,
    },
    BMA: {
      title: " Business Model Accelerator Program",
      items: bmaItems,
    },
    OLI : {
      title: "Operational Leadership Intensive Program",
      items: oliItems
    },
    TPP : {
      title: "Team PACE Program",
      items: tppItems
    },
     MMA : {
      title: " Mastering Model Accelerator ",
      items: mmaItems
    },
    PMP :{
      title : "Performance Management Program",
      items : pmpItems
    }
  };


  

  // Normalize ProgramType to uppercase for consistent matching
  const selectedType = programType?.toUpperCase() || "PACE";
  const { title, items } = contentMap[selectedType] || contentMap["PACE"];

  return (
    <div className="m-2 sm:m-5">
      <div className="my-10">
        <h2 className="text-[20px] md:text-[30px] font-bold leading-[150%] tracking-[-0.9px]">
          Welcome to The
          {programType === "PACE" ? (
            <span>
              {""} Business
              <span className="text-[#5278FF] mx-2"> P.A.C.E </span>
              Program
            </span>
          ) : (
            <span className="text-[#5278FF] mx-2">{title}</span>
          )}
        </h2>
        <p className="text-[#666] text-[16px] md:text-[20px] font-normal leading-[150%]">
          Program Objectives :  What you will learn
        </p>
      </div>

      <div className="rounded-[20px] md:rounded-[30px] bg-[linear-gradient(180deg,_#0D4E74_0%,_#062A57_100%)] p-3 md:p-8">
        <div className="space-y-5 xl:space-y-10">
          {items.map((item) => (
            <div key={item.id} className="flex items-start gap-x-3">
              <img src={ActivityIcon} alt="ActivityIcon" className="shrink-0" />
              <div className="text-sm md:text-base leading-[130%] text-white font-medium tracking-tighter text-left">
                <p>{item.text}</p>
                {item.points && (
                  <ul className="list-disc list-inside mt-2 space-y-2">
                    {item.points.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WelcomeBusiness;
