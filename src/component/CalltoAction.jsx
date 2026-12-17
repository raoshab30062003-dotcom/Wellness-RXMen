import React from 'react'
import { useState, useEffect } from "react";
import CallToAction from '../Images/trusted3men.webp'

export default function CalltoAction() {
  const [time, setTime] = useState(600); // 10 minutes = 600 sec
  const [index, setIndex] = useState(0);

const items = [
  "Zero Judgement",
  "100% Confidential",
  "Doctor Approved",
  "No Video Required"
];


useEffect(() => {
  const interval = setInterval(() => {
    setIndex((prev) => (prev + 1) % items.length);
  }, 2000); // change every 2 sec

  return () => clearInterval(interval);
}, []);

useEffect(() => {
  const interval = setInterval(() => {
    setTime((prev) => (prev <= 1 ? 600 : prev - 1));
  }, 1000);

  return () => clearInterval(interval);
}, []);
const formatTime = (t) => {
  const minutes = Math.floor(t / 60);
  const seconds = t % 60;
  return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
};
  return (
    <div>

      <div className='bg-blue-900 flex flex-col md:flex-row items-center md:items-start justify-between px-5 md:px-15 h-auto md:h-[500px] pt-10 md:pt-15 overflow-hidden relative'>

        {/* IMAGE (TOP ON MOBILE) */}
        <div className='order-1 md:order-2  flex justify-center'>
          <img 
            src={CallToAction} 
            alt="Call-To-Action" 
            className='w-[300px] md:w-[500px]'
          />
        </div>

        {/* TEXT CONTENT */}
        <div className='order-2 md:order-1 text-center md:text-left mt-[40px] md:mt-0'>

          <h1 className="bg-gradient-to-b from-white to-blue-200 bg-clip-text text-transparent text-4xl md:text-5xl font-semibold">
            Ready to Fix ED or PE
          </h1>

          <p className="bg-gradient-to-b from-white to-blue-200 bg-clip-text text-transparent text-4xl md:text-5xl font-semibold">
            From The Root?
          </p>

          <p className='bg-gradient-to-b from-white to-blue-200 bg-clip-text text-transparent text-lg  md:text-xl py-3'>
            Book your completely private consultation today.
          </p>

          <p className='my-3 h-[30px] flex justify-center md:justify-start items-center '>
  <span className='text-black bg-white px-4  rounded-2xl py-1.5 md:py-2 text-blue-800 font-[700] text-[12px] md:text-base transition-all duration-500'>
    {items[index]}
  </span>
</p>

          {/* INPUT BOX */}
         <div className='w-full max-w-[290px] mx-auto md:mx-0 rounded-xl md:my-6 my-3 bg-[#ffbe68] my-10'>

  <h3 className='p-1 font-semibold text-sm md:text-base flex items-center justify-between'>
    <span>Free Bonuses Worth ₹4,000</span>
    <span className='bg-white px-2 py-0.5 rounded-lg text-xs md:text-sm text-blue-700 font-semibold flex gap-1'>
      <span >⏱</span> <span className='text-black'>{formatTime(time)}</span>
    </span>
  </h3>

  <div className='bg-white rounded-lg flex items-center'>
    <span className='border-r px-2 text-gray-600 text-sm '>+91</span>
    <input 
      type="text" 
      placeholder='Enter mobile number' 
      className='placeholder:text-gray-400 h-[40px]  pl-2 w-full text-sm outline-none'
    />
  </div>

</div>

          {/* BUTTON */}
          <div className='my-5'>
            <button className='md:text-white  md:w-auto px-7 font-semibold text-[14px] text-gray-400 md:text-[17px] bg-blue-700 p-2.5 rounded-xl'>
              Start My Private Consultation
            </button>
          </div>

        </div>

      </div>

    </div>
  )
}