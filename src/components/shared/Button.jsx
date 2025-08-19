import React from 'react';

const Button = ({ label, onClick, customClass }) => {
  return (
    // <button
    //   onClick={onClick}
    //   className={`bg-gradient-to-t from-[#EF9A19] to-[#FFC938] w-full border-[1.5px] border-[#FFC938] text-[#1C1B1D] py-3 px-5 font-bold text-[16px] leading-[19px] rounded-[8px] 
    //   ${customClass} 
    //   transition-all duration-300 ease-in-out 
    //   hover:bg-gradient-to-t from-[#FFC938] to-[#EF9A19] 
    //   hover:scale-105 hover:shadow-sm hover:shadow-[#FFC938]`}
    // >
    //   {label}
    // </button>
    <button
       onClick={onClick}
       className={`border-2 border-[#FFFFFF66] rounded-lg w-[108px] h-[55px] text-[#1C1B1D] font-bold`}
       style={{background: "linear-gradient(5.12deg, #EF9A19 -0.37%, #FFC938 108.9%)"}}

     >
       {label}
     </button>
  );
};

export default Button;


// 
