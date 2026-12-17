import React from 'react'
import thumpsUpoctor from '../Images/thumsupDoctor.webp'
export default function Guranted_page() {
  return (
    <div className='bg-[#fafafa]  md:px-6 md:mx-53 p-3 rounded-2xl h-[560px] relative overflow-hidden'>
      <div className='px-5'>
        <h1 className='text-blue-800 text-2xl md:text-4xl py-4 font-[700]'>Your progress Is Guranteed</h1>
        <p className=' md:text-[18px] text-gray-900 w-[350px]  md:w-[510px] font-[500]'>If you see no measurable improvement in your performance within 45 days, you get 100% of your money back.</p>
        <p className='mt-4'><span className='bg-white md:text-[16px] text-[12px] px-2 py-1 md:px-3  md:py-0.5 rounded-xl'>
            <span className='font-semibold  bg-white '>No</span> Judgement</span>
        </p>
      </div>

      <div className='flex md:block items-center md:mt-0 mt-15 justify-center'>
        <div className="bg-gradient-to-bl from-pink-300 to-white pb-3 md:pb-0 md:h-[290px] w-[370px] md:w-[600px] rounded-2xl mt-5 relative z-50">
        <div className='flex items-center justify-between border-b-3 border-pink-300  border-dotted px-5 py-3'>
            <div className='leading-tight'>
            <h1 className='font-semibold text-xl md:text-2xl text-red-500'>Save 80%</h1>
            <h2 className='font-semibold text-xl md:text-2xl text-red-500 '>Indian Festive Sale</h2>
            <p className='text-[14px] md:text-[18px]'><span className='font-semibold pr-1'>+Free</span> Bonuses (Worth $4,000)</p>
        </div>

        <div className='leading-tight'>
          <p className='line-through  font-semibold  text-[22px] md:text-[26px]'>$499</p>
          <p className='font-semibold text-[22px] md:text-[26px]'>$99</p>
        </div>
        </div>
        <div className='border mx-4 mt-2 md:mt-4 mb-2 bg-white md:p-2 p-1.5 border-gray-400 rounded-[8px]'>
        <span className='border-r pr-2 border-gray-500 text-gray-600 md:text-[16px] text-[15px]'>+91</span> 
        <span className='px-2'><input type="text" placeholder='Enter mobile number' className='placeholder:text-gray-[15px]            md:placeholder:text-gray-[17px] placeholder:text-gray-400'/></span>
       </div>
       <div className='bg-blue-600 md:py-1 py-1.5 rounded-lg text-[12px] md:text-[18px] mx-4 text-center text-white '>
        Start My Consultation
       </div>
       <div className='flex items-center gap-2 mx-5 mt-3'>
       <span><input type="checkbox" className='md:w-4 md:h-4'/></span>
       <span className='text-[12px] md:text-[16px]'>
         I have read, understood, and agree to the <a href="#" className='text-blue-600 underline'>terms and conditions</a></span>
       </div>
       <div className='border border-pink-200 text-black font-semibold rounded-xl px-2 bg-white absolute top-[-10px] right-[20px] md:top-[-10px] md:left-[360px] text-[12px] md:text-[15px]'>
        offer ends March 25, 11:59PM
       </div>

      </div>
      </div>

      <div><img src={thumpsUpoctor} alt="thumpsupdoctor" className='absolute md:top-[100px] top-[100px] right-[10px] md:left-[500px] h-[200px] md:h-[430px] z-40'/></div>
      <div className='mx-10 md:mx-5 mt-4 text-[12px] md:text-[14px] text-gray-600'>
        <span>We take the risk → You take the improvement</span>
      </div>
    </div>
  )
}
