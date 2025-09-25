"use client";
import AnimatedText from "../../components/AnimatedText";
import Layout from "../../components/Layout";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import { motion } from "framer-motion";
import Skills from "../../components/Skills";
import Experience from "../../components/Experience";
import Education from "../../components/Education";

const AnimatedNumbers = ({ value }) => {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 3000 });
  const isInView = useInView(ref, { once: true });
  
  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current && latest.toFixed(0) <= value) {
        ref.current.textContent = latest.toFixed(0);
      }
    });
  }, [springValue, value]);

  return <span ref={ref}></span>;
};

const StatCard = ({ value, label, index }) => (
  <motion.div 
    className="flex flex-col items-center justify-center p-6 bg-gray-100/70 dark:bg-gray-800/70 rounded-2xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105 hover:border-primary dark:hover:border-primaryDark"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    viewport={{ once: true }}
  >
    <span className="inline-block text-6xl font-bold text-primary dark:text-primaryDark mb-2 lg:text-5xl md:text-4xl sm:text-3xl">
      <AnimatedNumbers value={value} />+
    </span>
    <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 text-center md:text-base sm:text-sm">
      {label}
    </h2>
  </motion.div>
);

const About = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return (
    <main className="flex w-full flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Layout className="pt-16 pb-16">
        <AnimatedText
          text="Passion Fuels Purpose!"
          className="mb-16 lg:!text-7xl sm:!text-6xl xs:!text-4xl sm:mb-8"
        />

        <div className={`grid w-full gap-16 ${isMobile ? 'grid-cols-1' : 'grid-cols-8'} sm:gap-8 mb-32 md:mb-24 sm:mb-16`}>
          
          {/* Biography Section */}
          <motion.div 
            className={`${isMobile ? 'order-2' : 'col-span-3'} flex flex-col items-start justify-start xl:col-span-4 md:order-2 md:col-span-8`}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 text-2xl font-bold uppercase text-primary dark:text-primaryDark border-b-2 border-primary dark:border-primaryDark pb-2 lg:text-xl md:text-lg">
              Biography
            </h2>
            
            <div className="space-y-6 text-base leading-relaxed md:text-sm">
              <p className="font-medium">
                Hi, I'm <strong className="text-primary dark:text-primaryDark">Jingyasa Priyadarsini Rout</strong>, a passionate web developer and UI/UX designer with a drive for creating beautiful, functional, and user-centered digital experiences. With experience in modern web technologies, I am always looking for new and innovative ways to bring my clients' visions to life.
              </p>

              <p className="font-medium">
                I believe that design is about more than just making things look pretty – it's about <strong className="text-primary dark:text-primaryDark">solving problems</strong> and creating intuitive, enjoyable experiences for users. Whether I'm working on a website, mobile app, or other digital product, I bring my commitment to design excellence and user-centered thinking to every project I work on.
              </p>

              <p className="font-medium">
                I look forward to the opportunity to bring my skills and passion to your next project. Let's <strong className="text-primary dark:text-primaryDark">create something amazing together!</strong>
              </p>
            </div>
          </motion.div>

          {/* Profile Image */}
          <motion.div 
            className={`${isMobile ? 'order-1' : 'col-span-3'} relative h-max rounded-2xl border-2 border-solid border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 p-8 xl:col-span-4 md:order-1 md:col-span-8 shadow-2xl hover:shadow-3xl transition-all duration-300`}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="absolute top-0 -right-3 -z-10 w-[102%] h-[103%] rounded-[2rem] bg-gradient-to-br from-primary to-primaryDark opacity-20 dark:opacity-30" />
            <div className="absolute top-0 -right-3 -z-10 w-[102%] h-[103%] rounded-[2rem] bg-gray-900 dark:bg-gray-100" />
            <Image
              src="/images/profile/developer-pic-2.jpg"
              alt="Jingyasa Rout"
              className="w-full h-auto rounded-2xl filter hover:grayscale-0 transition-all duration-300"
              priority
              width={500}
              height={500}
            />
          </motion.div>

          {/* Statistics */}
          <div className={`${isMobile ? 'order-3' : 'col-span-2'} flex flex-col justify-between space-y-8 xl:col-span-8 xl:flex-row xl:space-y-0 xl:space-x-8 md:order-3`}>
            <StatCard value={10} label="Projects Completed" index={0} />
            <StatCard value={2} label="Years of Experience" index={1} />
            <StatCard value={15} label="Technologies Mastered" index={2} />
          </div>
        </div>

        {/* Skills Section */}
        <Skills />

        {/* Experience Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-32 lg:mt-24 md:mt-16"
        >
          <Experience />
        </motion.div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-32 lg:mt-24 md:mt-16"
        >
          <Education />
        </motion.div>
      </Layout>
    </main>
  );
};

export default About;
