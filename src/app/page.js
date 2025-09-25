"use client";
import AnimatedText from "..//components/AnimatedText";
import { LinkArrow } from "../components/Icons";
import Layout from "../components/Layout";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import HireMe from "../components/HireMe";
import TransitionEffect from "../components/TransitionEffect";
import { useState, useEffect } from "react";

export default function Home() {
  const [isMobile, setIsMobile] = useState(false);

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    // Check on mount
    checkScreenSize();

    // Listen for resize
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return (
    <>
      <TransitionEffect />
      
      <main className="flex items-center text-gray-900 w-full min-h-screen dark:text-gray-100 sm:items-start">
        <Layout className="pt-0 md:pt-16 sm:pt-16">
          <div className={`flex items-center justify-between w-full ${isMobile ? 'flex-col' : ''}`}>
            
            {/* Image Section */}
            <div className={`${isMobile ? 'w-full order-1' : 'w-1/2'}`}>
              <Image
                src="/images/profile/developer-pic-1.png"
                alt="Jingyasa Rout"
                className={`w-full h-auto ${!isMobile ? 'lg:hidden md:inline-block md:w-full' : ''}`}
                priority
                width={500}
                height={500}
              />
            </div>

            {/* Text Section */}
            <div className={`${isMobile ? 'w-full order-2 text-center' : 'w-1/2'} flex flex-col items-center self-center`}>
              <AnimatedText
                text="Turning Vision Into Reality With Code And Design."
                className={`!text-6xl ${isMobile ? '!text-center !text-4xl' : '!text-left'} xl:!text-5xl md:!text-5xl sm:!text-3xl`}
              />
              <p className="my-4 text-base font-medium md:text-sm sm:text-xs">
                As a skilled full-stack developer, I am dedicated to turning ideas into innovative web applications. 
                Explore my latest projects and articles, showcasing my expertise in React.js, Node.js, and modern web development.
              </p>
              
              <div className={`flex items-center mt-2 ${isMobile ? 'self-center' : 'self-start'}`}>
                <Link
                  href="/jingyasa_resume.pdf"
                  target={"_blank"}
                  className="flex items-center bg-gray-900 text-gray-100 p-2.5 px-6 rounded-lg text-lg font-semibold hover:bg-gray-100 hover:text-gray-900 border-2 border-solid border-transparent hover:border-gray-900 dark:bg-gray-100 dark:text-gray-900 hover:dark:bg-gray-900 hover:dark:text-gray-100 hover:dark:border-gray-100 md:p-2 md:px-4 md:text-base"
                  download={true}
                >
                  Resume <LinkArrow className={"w-6 ml-1"} />
                </Link>

                <Link
                  href="mailto:routjig09@gmail.com"
                  target={"_blank"}
                  className="ml-4 text-lg font-medium capitalize text-gray-900 underline dark:text-gray-100 md:text-base"
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </Layout>

        <HireMe />
      </main>
    </>
  );
}
