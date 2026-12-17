"use client";
import { useEffect, useState } from "react";

const TextCarousel = () => {
  const texts = [
    "Real result in 45 days",
    "Private",
    "Confidencial"
    // "Transform your body",
  ];

  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % texts.length);
        setFade(true);
      }, 300);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className=" mt-5">
      
      {/* 👇 Background stays constant */}
      <span className="bg-white md:px-4 px-2 md:py-2 py-1 rounded-full text-[10px] md:text-[16px]  shadow-md">
        
        {/* 👇 Only text fades */}
        <span
          className={`transition-opacity duration-300 ${
            fade ? "opacity-100" : "opacity-0"
          }`}
        >
          {texts[index]}
        </span>

      </span>

    </div>
  );
};

export default TextCarousel;