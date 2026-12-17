import React from "react";
import relationship from '../Images/exe-shg-26.webp'
import { useEffect, useState } from "react";
export default function Program_breakdown() {
    const TOTAL_TIME = 10 * 60; // 10 minutes in seconds
  const [time, setTime] = useState(TOTAL_TIME);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          return TOTAL_TIME; // 🔁 restart again
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

   const minutes = String(Math.floor(time / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");
  
  const data = [
    {
      id: 1,
      title: "Clinical Diagnosis",
      subtitle: "(20-30 min call)",
      points: [
        "Root-cause mapping",
        "Medical history",
        "Lifestyle patterns",
        "Hormonal/vascular assessment",
        "Masturbation style analysis",
      ],
    },
    {
      id: 2,
      title: "Lab Testing (if needed)",
      points: [
        "Testosterone",
        "Vitamin D",
        "Vitamin B12",
        "Thyroid",
        "Diabetes indicators",
      ],
    },
    {
      id: 3,
      title: "Prescription Treatment",
      subtitle: "(if required)",
      points: [
        "Targeted ED Medications",
        "Precision PE Medications",
      ],
    },
    {
      id: 4,
      title: "Performance Coaching",
      points: [
        "Timing control techniques",
        "Sensate focus exercises",
        "Correct positions for ED & PE",
        "Arousal control training",
        "Foreplay optimization",
        "Pelvic floor strengthening",
        "Regain core light",
      ],
    },
    {
      id: 5,
      title: "Weekly Tracking + SHI Scoring",
      points: [
        "Measurable weekly progress",
        "Treatment optimization",
        "Guidance from a dedicated coach",
      ],
    },
    {
      id: 6,
      title: "Unlimited Support",
      points: [
        "Chat access to your clinical team anytime",
      ],
    },
  ];

   const Meta = [
    {
      price: "Worth ₹3,000 — FREE",
      title: "The Exact Kegel Routine for Men (Video Guide)",
      desc: "Learn the correct pelvic-floor exercises that increase erection quality & timing.",
    },
    {
      price: "Worth ₹1,000 — FREE",
      title: "Anxiety-to-Arousal Toolkit",
      desc: "Mental rewiring before sex to avoid “performance pressure.”",
    },
    {
      price: "FREE",
      title: "Relationship Intimacy Guide",
      desc: "Improve communication, reduce conflict, rebuild closeness.",
    },
  ];

  return (
    <div className="bg-white px-6 md:px-53 py-8 md:py-16">

      {/* Heading */}
      <h1 className="text-blue-700 text-3xl md:text-5xl mb-8 md:mb-16">
        Inside Your Personalized Plan
      </h1>

      {/* Rows */}
      {data.map((item) => (
        <div
          key={item.id}
          className="grid grid-cols-1 md:grid-cols-[420px_1fr] gap-5 md:gap-10 md:mb-14 mb-8"
        >
          
          {/* LEFT */}
          <div className="flex items-start gap-4">
            <div className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center bg-blue-600 text-white rounded-xl text-lg font-semibold">
              {item.id}
            </div>

            <div>
              <h2 className="text-[17px] md:text-2xl font-semibold text-gray-800">
                {item.title}
              </h2>

              {item.subtitle && (
                <p className=" text-[17px] md:text-xl font-semibold text-gray-800 md:mt-1">
                  {item.subtitle}
                </p>
              )}
            </div>
          </div>

          {/* RIGHT */}
          <ul className="list-disc pl-6 text-gray-700 text-[18px] md:text-[22px] space-y-1 md:space-y-3">
            {item.points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>

        </div>
      ))}

        <div className="leading-tight bg-[#fff3c8]  h-full px-5 py-3  rounded-xl">
          <h1 className="text-blue-700 text-[30px] md:text-[42px] font-[600]">Free Bonuses Worth ₹4,000</h1>
          <h2 className="text-[30px] md:text-[42px] font-[600]">Included Today</h2>
          <div className="inline-flex items-center gap-2 bg-[#ffbe68] mt-2 px-4 py-1 rounded-full text-sm font-medium">
             <span className="font-semibold text-[16px]">⏱</span> Offer expires in <span className="font-semibold text-[16px] pl-2">{minutes}:{seconds}</span>
          </div>
          
          <div className="mt-[60px]">
            <img src={relationship} alt="relationship-books-image" />
          </div>
        </div>
        
       <div className="bg-white md:px-6  py-10 md:py-16">
      <div className="max-w-4xl  space-y-6">
        {Meta.map((item, i) => (
          <div key={i}>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#fff3c8] text-black text-[17px] md:text-[22px]  px-2 py-1 rounded-md text-sm font-bold mb-4">
              🎁 {item.price}
            </div>

            {/* Title */}
            <h2 className="text-xl md:text-2xl md:text-3xl font-[400]  text-gray-800">
              Bonus {i + 1} -{" "}
              <span className="font-[600]">{item.title}</span>
            </h2>

            {/* Description */}
            <p className="text-gray-800 text-[17px] md:text-[22.5px] mt-2">
              {item.desc}
            </p>

          </div>
        ))}

      </div>

    </div>



    </div>
  );
}