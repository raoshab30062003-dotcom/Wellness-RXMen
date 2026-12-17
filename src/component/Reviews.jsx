import React from 'react'
import Review from '../Images/reviews.svg'
import Review_mobile from '../Images/reviews-in-mobile-blur.webp'
export default function Reviews() {
  return (
    <div className='bg-[#fafafa] md:mx-53 my-[50px] h-full p-5 flex flex-col items-center rounded-xl'>
      <div className='py-4  text-center'>
        <h1 className='text-blue-600 md:px-0 px-20  font-semibold  md:text-[41px] text-[27px]'>⭐️ 4.9/5 based on 1,200+ verified men</h1>
      </div>
      <div>
        <img src={Review} alt="Review" className='hidden md:flex' />
        <img src={Review_mobile} alt="Review Mobile" className='flex md:hidden w-screen' />
      </div>
    </div>
  )
}
