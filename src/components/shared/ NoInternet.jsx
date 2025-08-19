
import React from 'react';
import noInternet from 'assets/images/noInternet.svg'
import { RefreshCcw } from "lucide-react";


const NoInternet = () => {
  return (
    <div className="flex justify-center items-center flex-col space-y-3 h-screen">

        <img src={noInternet} alt='noInternet' className='object-contain' />
      <h2 className='text-[16px] font-bold leading-[135%]'>No Internet Connection</h2> 
      <p className='text-[14px] font-normal leading-[24px] text-[#525252]'>You don’t have internet connection</p>
      <button
    onClick={() => window.location.reload()}
    className="flex items-center cursor-pointer gap-2 text-blue-600 hover:underline font-medium"
  >
    <RefreshCcw className="w-5 h-5" />
    Retry
  </button>
    </div>
  );
};

export default NoInternet;
