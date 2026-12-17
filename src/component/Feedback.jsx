import React from 'react'
import Frame from '../Images/Frame+2147225930.webp'
export default function Feedback() {
  return (
    <div className='bg-white px-6 md:px-53'>
      <div>
        <h1 className='py-3 md:py-5 text-[26px] md:text-[43px] leading-tight text-blue-700 font-bold'>Meet Arjun ,31</h1>
        <p className='text-gray-900 text-[19px] md:text-[22px]'>Hign-stress job. Weak erection</p>
        <p className='text-gray-900 text-[19px] md:text-[22px]'>Less than 1-min timing. Upset partner.</p>
      </div>

      <div className='flex items-start flex-col md:flex-row  md:justify-between'>
            <div>
                <h3 className='font-bold text-2xl md:text-3xl md:py-5 py-3'>Tried everything</h3>
                <ul className='list-disc pl-5 text-[17px] md:text-[21px] text-gray-700 flex md:flex-col gap-8 md:gap-0'>
                    <div>
                    <li>Ayurvedic booster</li>
                    <li>OTC pills</li>
                    </div>
                      <div>
                    <li>Internet hacks</li>
                    <li>Reducing porn</li>
                      </div>
                </ul>

                <div className='py-5 '>
                    <h3 className=' font-semibold text-2xl md:text-3xl text-gray-900 '>Nothing worked</h3>
                <p className='text-gray-800 text-[18px] md:text-[22px] md:py-3'>Because he wasn't fixing the actual cause.</p>
                </div>
                <div>
                    <h3 className='font-bold text-2xl md:text-3xl md:py-5 py-3'>After RxMen</h3>
                    <ul className='pb-10'>
                        <li className='text-[18px] md:text-[21px] text-gray-700 flex items-center '><span className='mr-2 bg-green-500 rounded-full text-[8px] md:text-[10px] text-white p-1'><i class="fa-solid fa-check"></i></span><span>Stronger morning erections</span></li>

                        <li className='text-[18px] md:text-[21px] text-gray-700 flex items-center ' ><span className='mr-2 bg-green-500 rounded-full text-[8px] md:text-[10px] text-white p-1'><i class="fa-solid fa-check"></i></span><span>3-4x improvement in timing</span></li>

                        <li className='text-[18px] md:text-[21px] text-gray-700 flex items-center '><span className='mr-2 bg-green-500 rounded-full text-[8px] md:text-[10px] text-white p-1'><i class="fa-solid fa-check"></i></span><span>Confidence restored</span></li>

                        <li className='text-[18px] md:text-[21px] text-gray-700 flex items-center '><span className='mr-2 bg-green-500 rounded-full text-[8px] md:text-[10px] text-white p-1'><i class="fa-solid fa-check"></i></span><span>No dependence on pills</span></li>

                        <li className='text-[18px] md:text-[21px] text-gray-700 flex items-center '><span className='mr-2 bg-green-500 rounded-full text-[8px] md:text-[10px] text-white p-1'><i class="fa-solid fa-check"></i></span><span>Better intimacy & communication</span></li>
                    </ul>
                </div>
                <div className=''>
                    <h3 className='text-gray-900 text-2xl md:text-3xl font-semibold py-3'>His story isn't rare.</h3>
                    <p className='text-[17px] md:text-[21px] text-gray-700'><span className='text-gray-800 font-semibold'>94% of men </span>who follow the RxMen protocol</p>
                    <p className='text-[17px] md:text-[21px] text-gray-700'>see <span className='text-gray-800 font-semibold'>measurable improvement </span>in <span className='text-gray-800 font-semibold'>4-6 weeks.</span></p>
                </div> 
            </div>
            <div>
                <img src={Frame} alt="Frame" className='w-[430px] h-[320px] md:w-[500px] md:h-[600px] mt-3'/>
            </div>
      </div>

    </div>
  )
}
