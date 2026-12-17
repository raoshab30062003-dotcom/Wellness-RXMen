import React from 'react'
import "@fontsource/inter"
import logo from '../Images/logo-blue-bg-ts.webp'
import Couple from '../Images/Group+1686555690.webp'
import TextCarousel from './TextCorousel'
import timer_icon from '../Images/timer-icon.svg'
export default function Heropage() {
  return (
<div className='h-full font-sans bg-blue-100 '>
   <div className='flex flex-col md:flex-row items-start justify-between gap-5'>
       <div className='pl-5 md:pl-25 pt-7.5 w-[75%]'>
             <div className=' h-[20px] lg:h-[25px]   '>
                  <img src={logo} alt="logo" className='h-full '  />
             </div> 
             <div className=''>
               <h1 className='text-blue-900 text-[28px] md:text-[42px] font-bold pt-15'>India's Only Science Backed Sexual Health Program for Men (20–45)</h1>
               <p className='pt-4 md:pt-1  md:text-[32px] font-[400]  md:font-semibold'>Improve Sexual Performance & Last Longer in Bed — Without Pills</p>
               <p className='text-[14px] md:text-[19px] pt-5 md:pt-3'>Built by India's top sexologists + performance coaches</p>
               <TextCarousel/>
              <div className="mt-5 p-1 h-auto pb-4 max-w-[540px]  rounded-3xl bg-gradient-to-bl from-pink-200 to-white relative">

                <div className='flex items-start justify-between   md:p-3   border-b-3 border-dotted border-pink-300 md:mx-4 mx-3  pt-2'>
                  <div className=''>
                     <div className='text-red-500 md:text-[26px] font-semibold '>Save 80%</div>
                     <div className='text-red-500 md:text-[26px] font-semibold'>Indian Festival Sale</div>
                     <div className='text-[12px] py-2 md:text-[19px]'><span className='  font-semibold'>+Free</span> Bonuses (Worth ₹4,000)</div>
                  </div>
                  <div>
                      <div className='text-[18px] md:text-3xl font-xl  line-through '>₹499</div>
                      <div className='text-[18px] md:text-3xl font-semibold pl-3 '>₹99</div>
                  </div>
                </div>
                 <div className='mx-2 md:mx-5 flex gap-2 my-3  border border-gray-300 rounded-xl p-1.5 md:p-2 bg-white items-center'>
                    <span className='font-medium border-r pr-2  md:text-[17px] text-gray-500  '>+91</span>
                    <input type="text" placeholder='Enter mobile number' className='w-full placeholder-gray-400 md:placeholder:text-[17px]' />
                  </div>
                  <div className='w-[350px] md:w-[500px] h-full mx-2 md:mx-5'>

                    <button className='w-[320px] md:w-[500px] font-semibold rounded-lg p-2.5 md:p-2 bg-blue-500 md:bg-blue-600 text-white md:text-[16px] text-[11px]'>Start My Consultation</button>

                    <div className='flex items-center gap-2 mt-3'>
                      <input type="checkbox" className="md:w-4 md:h-4" />
                      <p className='text-[10px] md:text-[15px]'>I have read, understood, and agree to the <a href="#" className='text-blue-800'>terms and conditions</a></p>
                    </div>
                  </div>
              </div>
              </div>

             <div className="border border-pink-200 absolute bottom-38 right-2 md:bottom-32 md:right-165 right-37 bg-white  rounded-xl px-2 py-1 flex items-center gap-1 shadow-sm">
  <img 
    src={timer_icon} 
    alt="watch-icon"  
    className="w-3 h-3 md:w-4 md:h-4"
  />
  {/* <span className="text-[10px] md:text-sm whitespace-nowrap">
    Offer ends March 25, 11:59 PM
  </span> */}
</div>
       </div>

               
      <div className=" mt-0 md:mt-60  md:w-[450px] w-[200px] mx-auto ">
  <img 
    src={Couple} 
    alt="couple_image" 
    className="w-full h-auto md:h-full object-cover"
  />
</div>
    </div>     
    </div>
  )
}
