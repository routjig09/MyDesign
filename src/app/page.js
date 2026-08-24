"use client";
import AnimatedText from "../components/AnimatedText";
import { LinkArrow } from "../components/Icons";
import Layout from "../components/Layout";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const FloatingElement = ({ children, delay = 0, duration = 0.8 }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration, delay, type: "spring", stiffness: 100 }}
    whileHover={{ y: -5, transition: { duration: 0.2 } }}
  >
    {children}
  </motion.div>
);

const GlowingOrb = ({ position, color, size = "w-64 h-64", blur = "blur-3xl" }) => (
  <div 
    className={`absolute ${position} ${size} ${color} rounded-full ${blur} opacity-20 dark:opacity-30 animate-pulse`}
    style={{ animationDuration: "4s" }}
  />
);

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <GlowingOrb position="top-20 -left-32" color="bg-primary" size={isMobile ? "w-48 h-48" : "w-64 h-64"} />
        <GlowingOrb position="bottom-20 -right-32" color="bg-primaryDark" size={isMobile ? "w-48 h-48" : "w-64 h-64"} />
        <GlowingOrb position="top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" color="bg-purple-500" size={isMobile ? "w-64 h-64" : "w-96 h-96"} />
        
        {/* Enhanced floating particles - Fewer on mobile */}
        <div className="absolute inset-0">
          {[...Array(isMobile ? 4 : 8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/40 dark:bg-primaryDark/40 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: `
              radial-gradient(circle at 1px 1px, rgba(182,62,150,0.3) 1px, transparent 0)
            `,
            backgroundSize: isMobile ? '30px 30px' : '50px 50px'
          }} />
        </div>
      </div>

      <Layout className={`relative z-10 ${isMobile ? 'pt-8 pb-12 px-4' : 'pt-20 pb-20'}`}>
        <div className={`grid ${isMobile ? 'grid-cols-1 gap-8' : 'lg:grid-cols-2 gap-16'} items-center ${isMobile ? 'min-h-[90vh]' : 'min-h-[80vh]'}`}>
          
          {/* Enhanced Image Section - First on mobile */}
          <div className={`${isMobile ? 'order-1 flex justify-center' : 'lg:order-2 order-1 flex justify-center'}`}>
            <FloatingElement delay={0.6}>
              <div className="relative group">
                
                {/* Enhanced animated rings with gradient borders - Smaller on mobile */}
                <div className="absolute inset-0 -m-4">
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ 
                      width: "120%", 
                      height: "120%", 
                      left: "-10%", 
                      top: "-10%",
                      background: `conic-gradient(from 0deg, rgba(182,62,150,0.3), rgba(147,51,234,0.2), rgba(88,230,217,0.3), rgba(182,62,150,0.3))`,
                      padding: '2px'
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="w-full h-full rounded-full bg-gray-50 dark:bg-gray-900" />
                  </motion.div>
                  
                  <motion.div
                    className="absolute inset-0 border-2 border-purple-500/20 rounded-full"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    style={{ width: "140%", height: "140%", left: "-20%", top: "-20%" }}
                  />
                </div>

                {/* Enhanced image container */}
                <motion.div
                  className=" z-10 group-hover:scale-105 transition-transform duration-500"
                  whileHover={{ rotate: [0, -1, 1, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <div className={` overflow-hidden ${isMobile ? 'rounded-2xl' : 'rounded-3xl'} bg-gradient-to-br from-white to-gray-100 dark:from-gray-700 dark:to-gray-800 ${isMobile ? 'p-3' : 'p-4'} shadow-2xl border border-gray-200/50 dark:border-gray-600/50`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/3 to-primaryDark/5 dark:from-primary/10 dark:via-purple-500/5 dark:to-primaryDark/10" />
                    
                    <div className={`relative z-10 ${isMobile ? 'rounded-xl' : 'rounded-2xl'} overflow-hidden`}>
                      <Image
                        src="/Pixar.png"
                        alt="Jingyasa Priyadarsini Rout"
                        width={isMobile ? 300 : 400}
                        height={isMobile ? 300 : 400}
                        className="w-full h-auto object-cover"
                        priority
                      />
                    </div>

                    {/* Enhanced decorative elements - Smaller on mobile */}
                    <div className={`absolute -top-1 -right-1 ${isMobile ? 'w-4 h-4' : 'w-6 h-6'} bg-gradient-to-r from-primary to-purple-500 rounded-full animate-ping`} />
                    <div className={`absolute -bottom-1 -left-1 ${isMobile ? 'w-3 h-3' : 'w-4 h-4'} bg-gradient-to-r from-purple-500 to-primaryDark rounded-full animate-pulse`} />
                    
                    
                    
                    {/* Enhanced floating badge - Adjusted for mobile */}
                    <motion.div
                      className={`absolute ${isMobile ? '-bottom-4' : '-bottom-6'} left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-800 ${isMobile ? 'px-4 py-2' : 'px-6 py-3'} ${isMobile ? 'rounded-xl' : 'rounded-2xl'} shadow-xl border border-gray-200 dark:border-gray-600 z-40`}
                      initial={{ y: 30, opacity: 0, scale: 0.8 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      transition={{ delay: 1.8, duration: 0.6, type: "spring" }}
                      whileHover={{ y: -8, scale: 1.05 }}
                    >
                      <div className="flex items-center space-x-2">
                        <motion.span 
                          className={isMobile ? 'text-lg' : 'text-xl'}
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity, repeatDelay: 4 }}
                        >
                          🚀
                        </motion.span>
                        <span className={`${isMobile ? 'text-xs' : 'text-sm'} font-semibold text-gray-700 dark:text-gray-300`}>
                          Available for work
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Enhanced floating tech icons - Hidden on mobile for cleaner look */}
                {!isMobile && (
                  <div className="absolute inset-0 pointer-events-none">
                    {[
                      { icon: "⚛️", position: "top-4 -left-10", delay: 2 },
                      { icon: "🚀", position: "top-1/3 -right-14", delay: 2.5 },
                      { icon: "💻", position: "bottom-1/3 -left-14", delay: 3 },
                      { icon: "🎨", position: "bottom-4 -right-10", delay: 3.5 }
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        className={`absolute ${item.position} text-xl bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-600`}
                        initial={{ scale: 0, rotate: -180, opacity: 0 }}
                        animate={{ scale: 1, rotate: 0, opacity: 1 }}
                        transition={{ delay: item.delay, type: "spring", stiffness: 200 }}
                        whileHover={{ 
                          scale: 1.2, 
                          rotate: 15,
                          y: -5,
                          transition: { duration: 0.2 }
                        }}
                      >
                        <motion.div
                          animate={{ 
                            y: [0, -5, 0],
                            rotate: [0, 5, -5, 0] 
                          }}
                          transition={{ 
                            duration: 3 + index * 0.5, 
                            repeat: Infinity,
                            repeatDelay: 2 
                          }}
                        >
                          {item.icon}
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </FloatingElement>
          </div>

          {/* Hero Content - Mobile optimized */}
          <div className={`space-y-6 ${isMobile ? 'order-2 text-center' : 'lg:order-1 order-2'}`}>
            
            {/* Greeting */}
            <FloatingElement delay={0.2}>
              <motion.div 
                className="inline-block"
                animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3 }}
              >
                <span className={isMobile ? 'text-3xl' : 'text-4xl'}>👋</span>
              </motion.div>
              <span className={`ml-3 ${isMobile ? 'text-lg' : 'text-xl'} text-gray-600 dark:text-gray-400 font-medium`}>
                Hello, I'm
              </span>
            </FloatingElement>

            {/* Main Heading */}
            <FloatingElement delay={0.4}>
              <h1 className={`${isMobile ? 'text-4xl' : 'text-6xl lg:text-7xl'} font-bold leading-tight`}>
                <span className="text-gray-900 dark:text-white">Jingyasha</span>
                <br />
                <span className="bg-gradient-to-r from-primary via-purple-500 to-primaryDark bg-clip-text text-transparent">
                  Priyadarsini Rout
                </span>
              </h1>
            </FloatingElement>

            {/* Subtitle - Stack on mobile */}
            <FloatingElement delay={0.6}>
              <div className={`flex ${isMobile ? 'flex-col gap-3' : 'flex-wrap gap-2'} ${isMobile ? 'text-lg' : 'text-xl lg:text-2xl'} font-semibold text-gray-700 dark:text-gray-300`}>
                <motion.span
                  className={`bg-primary/10 dark:bg-primaryDark/10 text-primary dark:text-primaryDark ${isMobile ? 'px-6 py-3' : 'px-4 py-2'} rounded-full border border-primary/20 dark:border-primaryDark/20 ${isMobile ? 'mx-auto' : ''}`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  Java Full-Stack Developer
                </motion.span>
                {!isMobile && <span className="text-gray-400 dark:text-gray-500">•</span>}
                <motion.span
                  className={`bg-purple-500/10 text-purple-600 dark:text-purple-400 ${isMobile ? 'px-6 py-3' : 'px-4 py-2'} rounded-full border border-purple-500/20 ${isMobile ? 'mx-auto' : ''}`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  Software Engineer
                </motion.span>
              </div>
            </FloatingElement>

            {/* Description */}
            <FloatingElement delay={0.8}>
              <p className={`${isMobile ? 'text-base' : 'text-lg'} text-gray-600 dark:text-gray-400 leading-relaxed ${isMobile ? 'max-w-sm mx-auto' : 'max-w-xl'}`}>
                {/* I craft <span className="text-primary dark:text-primaryDark font-semibold">innovative web applications</span> that 
                solve real-world problems. Passionate about creating seamless user experiences with 
                modern technologies like <span className="font-semibold">React.js</span>, <span className="font-semibold">Node.js</span>, 
                and <span className="font-semibold">AI/ML</span>. */}
                I’m a <span className="text-primary dark:text-primaryDark font-semibold">Software Engineer</span> passionate about building 
scalable, user-focused applications with <span className="font-semibold">Java</span>, <span className="font-semibold">Spring Boot</span>, 
<span className="font-semibold">React</span>, and modern web technologies. I enjoy solving 
real-world problems through <span className="font-semibold">clean code</span>, thoughtful system design, and continuous learning.

              </p>
            </FloatingElement>

            {/* Stats - Compact on mobile */}
            <FloatingElement delay={1.0}>
              <div className={`grid grid-cols-3 ${isMobile ? 'gap-4 py-6' : 'gap-8 py-8'}`}>
                {[
                  { number: "10+", label: "Projects" },
                  { number: "1+", label: "Years" },
                  { number: "100%", label: "Passion" }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.2 + index * 0.1, type: "spring", stiffness: 200 }}
                  >
                    <div className={`${isMobile ? 'text-2xl' : 'text-3xl'} font-bold text-primary dark:text-primaryDark`}>
                      {stat.number}
                    </div>
                    <div className={`${isMobile ? 'text-xs' : 'text-sm'} text-gray-500 dark:text-gray-400 font-medium`}>
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </FloatingElement>

            {/* Action Buttons - Full width on mobile */}
            <FloatingElement delay={1.4}>
              <div className={`flex ${isMobile ? 'flex-col' : 'flex-col sm:flex-row'} gap-4 ${isMobile ? 'w-full' : ''}`}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={isMobile ? 'w-full' : ''}>
                  <Link
                    href="mailto:routjig09@gmail.com"
                    className={`group relative overflow-hidden bg-primary hover:bg-primary/90 dark:bg-primaryDark dark:hover:bg-primaryDark/90 text-white dark:text-gray-900 ${isMobile ? 'px-6 py-4' : 'px-8 py-4'} rounded-2xl font-semibold ${isMobile ? 'text-base' : 'text-lg'} transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center ${isMobile ? 'w-full' : ''}`}
                  >
                    <span className="relative z-10">Let's Work Together</span>
                    <motion.div
                      className="absolute inset-0 bg-white/20 dark:bg-black/20"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.5 }}
                    />
                    <motion.span
                      className="ml-2 group-hover:translate-x-1 transition-transform duration-300"
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    >
                      →
                    </motion.span>
                  </Link>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={isMobile ? 'w-full' : ''}>
                  {/* <Link
                    href="/jingyasha_resume.pdf"
                    target="_blank"
                    className={`group border-2 border-gray-300 dark:border-gray-600 hover:border-primary dark:hover:border-primaryDark text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primaryDark ${isMobile ? 'px-6 py-4' : 'px-8 py-4'} rounded-2xl font-semibold ${isMobile ? 'text-base' : 'text-lg'} transition-all duration-300 flex items-center justify-center backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800 ${isMobile ? 'w-full' : ''}`}
                    download
                  >
                    <span>Download Resume</span>
                    
                  </Link> */}

                  <a
                    href="/jingyasha_resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    download="jingyasha_resume.pdf"
                    className={`group border-2 border-gray-300 dark:border-gray-600 hover:border-primary dark:hover:border-primaryDark text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primaryDark ${isMobile ? 'px-6 py-4' : 'px-8 py-4'} rounded-2xl font-semibold ${isMobile ? 'text-base' : 'text-lg'} transition-all duration-300 flex items-center justify-center backdrop-blur-sm bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800 ${isMobile ? 'w-full' : ''}`}
                    >
                    <span>Download Resume</span>
                  </a>
                </motion.div>
              </div>
            </FloatingElement>
          </div>
        </div>

        {/* Social proof section - Compact on mobile */}
        <FloatingElement delay={2}>
          <div className={`${isMobile ? 'mt-12' : 'mt-20'} text-center`}>
            <p className={`text-gray-500 dark:text-gray-400 mb-6 ${isMobile ? 'text-sm' : ''}`}>Trusted by amazing people & companies</p>
            <div className={`flex justify-center items-center ${isMobile ? 'space-x-4' : 'space-x-8'} opacity-60 dark:opacity-40 flex-wrap gap-4`}>
              {["AICTE", "Accenture", "PRASUNETHON", "Open Source"].map((company, index) => (
                <motion.div
                  key={company}
                  className={`${isMobile ? 'text-sm' : 'text-lg'} font-semibold text-gray-600 dark:text-gray-400 ${isMobile ? 'px-2 py-1' : 'px-4 py-2'} rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 0.6, y: 0 }}
                  transition={{ delay: 2.2 + index * 0.1 }}
                  whileHover={{ opacity: 1, scale: 1.05 }}
                >
                  {company}
                </motion.div>
              ))}
            </div>
          </div>
        </FloatingElement>
      </Layout>
    </main>
  );
}
