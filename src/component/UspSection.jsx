import React from 'react'
import Bharat from '../Images/bharat.svg'
import Rxmen from '../Images/rxmen-mastery-2026-desktop.svg'
import bedroom from '../Images/bedroom-mastery-rx-mobile.svg'
export default function UspSection() {
  return (
    <>
    <div className='bg-white   px-4 md:px-53 flex flex-col md:flex-row items-start justify-between  md:gap-15 pt-16'>
     <div className=' md:w-[50%]'>
      <h1 className='text-gray-800 text-[28px] md:text-[39px] leading-tight font-[500]'>India's Only Root-Cause Sexual Health Program</h1>
      <div className='flex flex-col gap-2 md:gap-3'> 
      <h3 className='text-blue-600 text-[22px] md:text-[26px] pt-3 md:py-3 font-bold'>A complete system built by:</h3>
        <p className='text-[18px] md:text-[22px] text-gray-800'>Top sexologists (Dr. T.S.S Rao, Dr. Anita Shyam & more)</p>
        <p className='text-[18px] md:text-[22px] text-gray-800'>Clinical psychologists</p>
        <p className='text-[18px] md:text-[22px] text-gray-800'> Performance coaches trained in arousal science</p>
        <p className='text-[18px] md:text-[22px] text-gray-800'>Medical advisors tracking SHI improvement</p>
      </div>
       <div>
                    <h3 className='font-bold text-[22px] md:text-3xl py-5 text-blue-700'>Everything is done privately, online, from home:</h3>
                    <ul className='pb-10 flex flex-col gap-3'>
                        <li className='text-[18px] md:text-[22px] text-gray-700 flex items-center '><span className='mr-2 bg-green-500 rounded-full text-[8px] md:text-[10px] text-white p-1'><i class="fa-solid fa-check"></i></span><span>Root-cause diagnosos</span></li>

                        <li className='text-[18px] md:text-[22px] text-gray-700 flex items-center ' ><span className='mr-2 bg-green-500 rounded-full text-[8px] md:text-[10px] text-white p-1'><i class="fa-solid fa-check"></i></span><span>Unlimited chat support</span></li>

                        <li className='text-[18px] md:text-[22px] text-gray-700 flex items-center '><span className='mr-2 bg-green-500 rounded-full text-[8px] md:text-[10px] text-white p-1'><i class="fa-solid fa-check"></i></span><span>Personal trearment plan</span></li>

                        <li className='text-[18px] md:text-[22px] text-gray-700 flex items-center '><span className='mr-2 bg-green-500 rounded-full text-[8px] md:text-[10px] text-white p-1'><i class="fa-solid fa-check"></i></span><span>Weekly tracking & optimization</span></li>

                        <li className='text-[18px] md:text-[22px] text-gray-700 flex items-center '><span className='mr-2 bg-green-500 rounded-full text-[8px] md:text-[10px] text-white p-1'><i class="fa-solid fa-check"></i></span><span>Behavioural + physical + psychological coaching</span></li>

                        <li className='text-[18px] md:text-[22px] text-gray-700 flex items-center '><span className='mr-2 bg-green-500 rounded-full text-[8px] md:text-[10px] text-white p-1'><i class="fa-solid fa-check"></i></span><span>Prescribed medicines discreetly delivered at home (if required)</span></li>
                    </ul>
                </div>

     </div>
   <div className='flex items-start mb-10'> <img src={Bharat} alt="Bharat-img" className='h-[400px] w-screen md:w-[500px] md:h-auto '/> </div>
    </div>
    <div>
        <img src={Rxmen} alt="Rxmen" className='hidden md:flex' />
        <img src={bedroom} alt="Rxmen" className='md:hidden w-full' />
    </div>
    </>
  )
}
