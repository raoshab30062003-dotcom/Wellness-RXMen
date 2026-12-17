import React from 'react'
import google from '../Images/google-icon-logo.svg'
export default function FooterSection() {
  return (
    <div className="bg-[#eef3f9] px-5 md:px-20 py-10">

      {/* TOP ROW (LOGO + RATING) */}
      <div className="flex items-center justify-between">

        <h1 className="text-3xl md:text-5xl font-bold text-blue-600">
          RxMen
        </h1>

        <div className="bg-white rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm">
          <span className="w-7 md:w-10 font-bold text-red-500"><img src={google} alt="google" className='w-full' /></span>
          <div>
            <p className="text-xs md:text-sm text-gray-700">
              Google Rating
            </p>
            <div className="flex items-center gap-1">
              <span className="font-semibold text-sm md:text-base">4.3</span>
              <span className="text-orange-500 text-xs md:text-sm">★★★★★</span>
            </div>
          </div>
        </div>

      </div>

      {/* TEXT */}
      <p className="text-gray-700 text-sm md:text-lg leading-relaxed mt-6 max-w-[800px]">
        RxMen is India’s first doctor-led, digital men’s-health brand. We deliver
        confidential, stigma-free, root-cause care for ED and related concerns
        uniting medical treatment with science-backed Performance Coaching.
        Our sexologists and therapists are trained under Dr. TSS Rao.
        Personalised, clinically guided plans, designed for modern men.
      </p>

      {/* EMAIL */}
      <div className="flex items-center gap-2 mt-6 text-blue-600">
        <span className="text-lg">📧</span>
        <span className="text-sm md:text-base">
          contact@rxmen.com
        </span>
      </div>

      {/* DIVIDER */}
      <div className="border-t border-gray-300 mt-8 pt-5">

        {/* LINKS + COPYRIGHT */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

          {/* LINKS (LEFT on mobile) */}
          <div className="flex gap-5 text-sm text-blue-600">
            <a href="#">Terms & Conditions</a>
            <a href="#">Privacy Policy</a>
          </div>

          {/* COPYRIGHT (BELOW on mobile, RIGHT on desktop) */}
          <p className="text-sm text-gray-600">
            Copyright © 2025. All rights reserved
          </p>

        </div>

      </div>

    </div>
  )
}