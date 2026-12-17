import React from 'react'
import NokJok from '../Images/NokZokFamily.webp'
import brain from '../Images/brain-rx-v2.webp'
import Nerves from '../Images/Nerves.webp'
import blood from '../Images/Blood+Flow.webp'
import Behavoiur from '../Images/Behavior.webp'
import Timing from '../Images/Timing+drops.webp'
import Erection from '../Images/Erections+weaken.webp'
import confidence from '../Images/Confidence+collapses.webp'
import Drugs from '../Images/drugs.avif'
export default function Awarness() {
  return (
    <div className='bg-white flex items-center justify-center   px-6 md:px-53'>
       {/* If you’ve been struggling with */}
       <div className="md:mt-6  ">
        <h2 className="px-3 text-3xl md:text-4xl md:text-[40px] font-bold leading-tight text-black text-blue-700 py-10">If you’ve been struggling with</h2>
         <div className="flex flex-col md:flex-row gap-2 md:gap-5">
          <div className="pl-3 md:pl-0 max-w-3xl text-gray-700 text-[18px] md:text-[22px] leading-9 ">
               <ul className="list-disc pl-5 flex flex-col gap-5 ">
                <li><span className="bg-blue-200  text-gray-900">Losing Confidence</span> during intimacy</li>
                <li><span className="bg-blue-200  text-gray-900">Avoiding intimacy</span> after one bad experience</li>
                <li><span className="bg-blue-200  text-gray-900">Depending on pills</span> to get through the moment</li>
               </ul>
          </div>
          <div className="pl-3 md:pl-0 max-w-3xl text-gray-700 text-[18px] md:text-[22px] leading-9 ">
              <ul className="list-disc pl-5 flex flex-col  gap-5 w-[300px]">
                <li><span className="bg-blue-200  text-gray-900">feeling unsatisfied</span> with partner</li>
                <li><span className="bg-blue-200  text-gray-900">Finishing sooner</span> than you'd like</li>
                <li><span className="bg-blue-200  text-gray-900">Anxiety</span> before sex</li>
               </ul>
          </div>
         </div>
         <div className="mt-5">
          <img src={NokJok} alt="Nokjok_image" className="md:rounded-t-2xl"/>
          <div className="text-white bg-blue-900 p-3 px-7  md:rounded-b-2xl">
            <div className=" text-[18px] md:text-[22px] font-semibold">You’re not alone</div>
            <div className="font-semibold text-[18px] md:text-[21px]">More than 40% of Indian men silently face ED or PME.</div>
          </div>
         </div>
         {/* The worst part ? */}
         <div className="px-4 py-4 md:px-0 md:py-5 ">
          <h1 className="font-medium pb-2.5 md:pb-5 text-2xl md:text-3xl ">The worst part?</h1>
          <ul className="max-w-3xl text-gray-800 text-[18px] md:text-[22px] leading-8 md:leading-9 flex flex-col gap-0 md:gap-2">
            <li>Most men stay silent.</li>
            <li>Most men blame themselves.</li>
            <li className="">Most men feel "less of a man" when something goes wrong in bed.</li>
            <li className='text-gray-700 pt-2'>But this isn't a "manhood" problem. it's a <span className="bg-blue-200  text-gray-900">clinical, fixable, root-cause problem.</span></li>
          </ul>
         </div>
         {/* Nobody teaches men this: */}
         <div className=''>
          <h1 className="px-4 md:px-0 pt-5 text-3xl md:text-4xl text-blue-800 font-bold">Nobody teaches men this:</h1>
          <p className="px-4 md:px-0 pt-2 md:pt-3 text-[18px] md:text-[22px] text-gray-800">Sexual performance depends on <span className="font-bold">4 systems working together:</span></p>

          <div className="flex flex-col md:flex-row items-start  md:items-center py-4 md:gap-10 gap-5">
          <div className="flex flex-col gap-4">

             <div className="flex items-center gap-4">
              <span><img src={brain} alt="brain-image" className="md:rounded-lg rounded-xl md:p-1 p-2 bg-blue-200 w-10 md:w-15"/></span>
              <span className="text-[17px] md:text-xl text-gray-800"><span className="font-semibold text-[17px] md:text-[22px] pr-1 rounded-lg p-1">Brain</span>(anxiety vs. arousel control)</span>
             </div>

             <div className="flex items-center gap-4">
              <span><img src={Nerves} alt="Nerves-image" className="md:rounded-lg rounded-xl md:p-1 p-2 bg-blue-200 w-10 md:w-15"/></span>
              <span  className=" text-[17px] md:text-xl text-gray-800"><span className=" font-semibold md:text-[22px] pr-1 rounded-lg p-1">Nerves</span><span>(sensitivity & signaling)</span></span>
             </div>
          </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
              <span><img src={blood} className="md:rounded-lg rounded-xl md:p-1 p-2 bg-blue-200 w-10 md:w-15" alt="Nerves-image"/></span>
              <span  className="text-[17px] md:text-xl  text-gray-800"><span className="font-semibold text-[17px] md:text-[22px] rounded-lg p-1 pr-1">Blood Flow</span><span>(vascular + hormonal balance)</span></span>
             </div>
              
             <div className="flex items-center gap-4">
              <span className="bg-blue-200 rounded-lg p-1"><img src={Behavoiur} alt="Nerves-image" className="md:rounded-lg rounded-xl md:p-1 p-2 bg-blue-200 w-10 md:w-15"/></span>
              <span  className="text-[17px] md:text-xl text-gray-800"><span className="font-semibold text-[17px] md:text-[22px] pr-1">Behaviour</span><span>(masturbation style,foreplay,rhythm)</span></span>
             </div>

            </div>
          </div>
          {/*  */}
            <div>
              <p className="text-gray-700 py-5 text-[18px]  md:text-[22px]">That's why a one-size-fits-all approach rarely works.</p>
              <p className="text-gray-700 py-3 text-[18px]  md:text-[22px]">When even one of these breaks…</p>
              <div className="flex items-center gap-5">
                <div className="flex flex-col items-center  bg-gray-200  md:bg-gray-300 p-3 py-5 md:p-2 rounded-2xl">
                <img src={Timing} alt="Timing" className="rounded-xl w-[270px]"/>
                 <span className="text-[14px] md:text-[17px]">Timing drops</span>
                </div>
                <div className="flex flex-col items-center  bg-gray-200 md:bg-gray-300  p-3 md:p-2 rounded-2xl">
                <img src={confidence} alt="confidence" className="rounded-xl w-[270px]"/>
                  <span className="text-[14px] md:text-[17px]">Confidence Collapses</span>
                </div>
                <div className="flex flex-col items-center bg-gray-200  md:bg-gray-300 p-3 py-5 md:p-2 rounded-2xl">
                  <img src={Erection} alt="Erection" className="rounded-xl w-[270px]"/>
                  <span className="text-[14px] md:text-[17px]">Erection Weaken</span>
                </div>
              </div>
            </div>
            {/* The hidden root cause */}
              <div>
                <h1 className='py-5 text-[27px]  md:text-[43px] leading-tight text-blue-700 font-bold'>The hidden root causes most men never discover:</h1>
                <ul className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-6'>
                 <li className="text-gray-800 text-[19px] md:text-[23px] flex items-center gap-2">
  
  <span className="flex items-center justify-center w-6 h-6 bg-red-600 text-white rounded-full text-xs">
    <i className="fa-solid fa-x"></i>
  </span>
  
  <span>Performance anxiety</span>

</li>
     <li className="text-gray-800 text-[19px] md:text-[23px] flex items-center gap-2">
  <span className="flex items-center justify-center w-6 h-6 bg-red-600 text-white rounded-full text-xs">
    <i className="fa-solid fa-x"></i>
  </span>
  <span>Weak pelvic floor muscles</span>
</li>

<li className="text-gray-800 text-[19px] md:text-[23px] flex items-center gap-2">
  <span className="flex items-center justify-center w-6 h-6 bg-red-600 text-white rounded-full text-xs">
    <i className="fa-solid fa-x"></i>
  </span>
  <span>Overthinking</span>
</li>

<li className="text-gray-800 text-[19px] md:text-[23px] flex items-center gap-2">
  <span className="flex items-center justify-center w-6 h-6 bg-red-600 text-white rounded-full text-xs">
    <i className="fa-solid fa-x"></i>
  </span>
  <span>Low testosterone</span>
</li>

<li className="text-gray-800 text-[19px] md:text-[23px] flex items-center gap-2">
  <span className="flex items-center justify-center w-6 h-6 bg-red-600 text-white rounded-full text-xs">
    <i className="fa-solid fa-x"></i>
  </span>
  <span>Stress + poor sleep</span>
</li>

<li className="text-gray-800 text-[19px] md:text-[23px] flex items-center gap-2">
  <span className="flex items-center justify-center w-6 h-6 bg-red-600 text-white rounded-full text-xs">
    <i className="fa-solid fa-x"></i>
  </span>
  <span>Low Vitamin D/B12</span>
</li>

<li className="text-gray-800 text-[19px] md:text-[23px] flex items-center gap-2">
  <span className="flex items-center justify-center w-6 h-6 bg-red-600 text-white rounded-full text-xs">
    <i className="fa-solid fa-x"></i>
  </span>
  <span>Sensitive Penis</span>
</li>

<li className="text-gray-800 text-[19px] md:text-[23px] flex items-center gap-2">
  <span className="flex items-center justify-center w-6 h-6 bg-red-600 text-white rounded-full text-xs">
    <i className="fa-solid fa-x"></i>
  </span>
  <span>Diabetes / hypertension</span>
</li>

<li className="text-gray-800 text-[19px] md:text-[23px] flex items-center gap-2">
  <span className="flex items-center justify-center w-6 h-6 bg-red-600 text-white rounded-full text-xs">
    <i className="fa-solid fa-x"></i>
  </span>
  <span>Tight-grip / Prone masturbation</span>
</li>
                </ul>
              </div>
              {/* say no to drugs */}
              <div className='bg-[#fff4d0] flex flex-col items-center justify-center h-[210px] rounded-xl mt-10'>
                <div>
                    <img src={Drugs} alt="Drugs" className='w-18 h-18' />
                </div>
                <div className='text-center'>
                    <p className='text-[19px] md:text-[22px]'>And here's the real truth:</p>
                    <p className='text-[19px] md:text-[23px] font-semibold'>No single pill can fix all theese root causes.</p>
                </div>

              </div>
              <div className='relative w-full aspect-video md:h-[500px] max-w-4xl mx-auto mt-8 rounded-2xl overflow-hidden'>
                <video className='w-full h-auto' controls>
                    <source src='https://s3.ap-south-1.amazonaws.com/qurex.in/images/new-journey-wellness/bedroommaster-v2.mp4' type="video/mp4"/>
                    "your browser does not support the video tag."
                </video>
              </div>

         </div>
       </div>
    </div>
  )
}
