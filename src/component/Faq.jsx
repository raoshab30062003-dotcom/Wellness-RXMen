import React from 'react'

export default function Faq() {
  return (
    <div className='md:mx-50 h-[600px]'>
      <div className='text-center py-6'><h1 className='text-blue-700 text-[30px] md:text-[42px] '>Real Question from Real Man</h1></div>
     <div className="w-full max-w-[800px] mx-auto px-3">
  <ul className='flex flex-col gap-3 md:gap-5'>

    <li className='bg-[#f2f5f9] text-gray-600 flex items-start justify-between px-4 md:px-5 py-3 rounded-xl'>
      <span className='text-sm md:text-xl leading-snug'>
        Is it Private?
      </span>
      <span className='text-blue-600 text-xl md:text-2xl font-semibold'>+</span>
    </li>

    <li className='bg-[#f2f5f9] text-gray-600 flex items-start justify-between px-4 md:px-5 py-3 rounded-xl'>
      <span className='text-sm md:text-xl leading-snug'>
        Do I have to show myself on video?
      </span>
      <span className='text-blue-600 text-xl md:text-2xl font-semibold'>+</span>
    </li>

    <li className='bg-[#f2f5f9] text-gray-600 flex items-start justify-between px-4 md:px-5 py-3 rounded-xl'>
      <span className='text-sm md:text-xl leading-snug'>
        Is this only pills?
      </span>
      <span className='text-blue-600 text-xl md:text-2xl font-semibold'>+</span>
    </li>

    <li className='bg-[#f2f5f9] text-gray-600 flex items-start justify-between px-4 md:px-5 py-3 rounded-xl'>
      <span className='text-sm md:text-xl leading-snug'>
        When will I see improvement?
      </span>
      <span className='text-blue-600 text-xl md:text-2xl font-semibold'>+</span>
    </li>

    <li className='bg-[#f2f5f9] text-gray-600 flex items-start justify-between px-4 md:px-5 py-3 rounded-xl'>
      <span className='text-sm md:text-xl leading-snug'>
        Will my partner know?
      </span>
      <span className='text-blue-600 text-xl md:text-2xl font-semibold'>+</span>
    </li>

    <li className='bg-[#f2f5f9] text-gray-600 flex items-start justify-between px-4 md:px-5 py-3 rounded-xl'>
      <span className='text-sm md:text-xl leading-snug'>
        Is this Safe?
      </span>
      <span className='text-blue-600 text-xl md:text-2xl font-semibold'>+</span>
    </li>

  </ul>
</div>
    </div>
  )
}
