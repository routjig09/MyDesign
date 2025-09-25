"use client";
import React, { useState, useEffect } from "react";
import { CircularText } from "./Icons";
import Link from "next/link";

const HireMe = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768); // md breakpoint
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Desktop positioning: fixed left-4 bottom-4
  // Mobile positioning: fixed right-8 top-0 (like in tutorial)
  const containerStyles = isMobile 
    ? "fixed right-8 top-0 flex items-center justify-center overflow-hidden absolute" 
    : "fixed left-4 bottom-4 flex items-center justify-center overflow-hidden";

  const circleSize = isMobile ? "w-24" : "w-48";
  const buttonSize = isMobile ? "w-12 h-12 text-[10px]" : "w-20 h-20";

  return (
    <div className={containerStyles}>
      <div className={`${circleSize} h-auto flex items-center justify-center relative`}>
        <CircularText className={"fill-gray-900 animate-spin-slow dark:fill-gray-100"} />

        <Link
          href="mailto:routjig09@gmail.com"
          className={`flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-900 text-gray-100 shadow-md border border-solid border-gray-900 ${buttonSize} rounded-full font-semibold hover:bg-gray-100 hover:text-gray-900 dark:bg-gray-100 dark:text-gray-900 hover:dark:bg-gray-900 hover:dark:text-gray-100 hover:dark:border-gray-100`}
        >
          Hire Me
        </Link>
      </div>
    </div>
  );
};

export default HireMe;
