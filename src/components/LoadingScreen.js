"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";

const LoadingScreen = ({ isLoading, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingSteps = [
    "Initializing portfolio...",
    "Loading components...", 
    "Preparing animations...",
    "Almost ready...",
    "Welcome!"
  ];

  // useEffect(() => {
  //   if (isLoading) {
  //     const interval = setInterval(() => {
  //       setProgress((prev) => {
  //         const newProgress = prev + Math.random() * 8 + 4;
          
  //         // Update loading step based on progress
  //         if (newProgress > 20 && loadingStep < 1) setLoadingStep(1);
  //         if (newProgress > 45 && loadingStep < 2) setLoadingStep(2);
  //         if (newProgress > 70 && loadingStep < 3) setLoadingStep(3);
  //         if (newProgress > 90 && loadingStep < 4) setLoadingStep(4);
          
  //         if (newProgress >= 100) {
  //           clearInterval(interval);
  //           setTimeout(() => onComplete(), 800);
  //           return 100;
  //         }
  //         return newProgress;
  //       });
  //     }, 120);

  //     return () => clearInterval(interval);
  //   }
  // }, [isLoading, onComplete, loadingStep]);

  useEffect(() => {
  if (!isLoading) return;

  const interval = setInterval(() => {
    setProgress((prev) => {
      const newProgress = Math.min(
        prev + Math.random() * 8 + 4,
        100
      );

      if (newProgress >= 100) {
        clearInterval(interval);

        setTimeout(() => {
          onComplete();
        }, 800);

        return 100;
      }

      return newProgress;
    });
  }, 120);

  return () => clearInterval(interval);
}, [isLoading, onComplete]);

useEffect(() => {
  if (progress > 90) {
    setLoadingStep(4);
  } else if (progress > 70) {
    setLoadingStep(3);
  } else if (progress > 45) {
    setLoadingStep(2);
  } else if (progress > 20) {
    setLoadingStep(1);
  } else {
    setLoadingStep(0);
  }
}, [progress]);

  if (!isLoading) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        scale: 1.1,
        filter: "blur(10px)"
      }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-30 dark:opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent"
            style={{ left: `${(i * 5)}%` }}
            animate={{ 
              opacity: [0.1, 0.3, 0.1],
              scaleY: [0.5, 1, 0.5] 
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              delay: i * 0.1 
            }}
          />
        ))}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`h-${i}`}
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-primaryDark/20 to-transparent"
            style={{ top: `${(i * 8)}%` }}
            animate={{ 
              opacity: [0.1, 0.3, 0.1],
              scaleX: [0.3, 1, 0.3] 
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              delay: i * 0.15 
            }}
          />
        ))}
      </div>

      {/* Floating Geometric Shapes */}
      {/* <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute ${i % 2 === 0 ? 'bg-primary/10' : 'bg-primaryDark/10'} ${
              i % 3 === 0 ? 'rounded-full' : i % 3 === 1 ? 'rounded-lg' : 'rounded-none rotate-45'
            }`}
            style={{
              width: `${Math.random() * 60 + 20}px`,
              height: `${Math.random() * 60 + 20}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 200 - 100],
              y: [0, Math.random() * 200 - 100],
              rotate: [0, 360],
              scale: [1, Math.random() * 0.5 + 0.8, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div> */}
      {/* Floating Geometric Shapes */}
<div className="absolute inset-0">
  {[
    {
      width: 45,
      height: 55,
      left: 10,
      top: 20,
      moveX: 80,
      moveY: -50,
      scale: 1.1,
      duration: 9,
      delay: 0,
    },
    {
      width: 60,
      height: 40,
      left: 25,
      top: 70,
      moveX: -60,
      moveY: 70,
      scale: 0.9,
      duration: 10,
      delay: 1,
    },
    {
      width: 35,
      height: 65,
      left: 50,
      top: 15,
      moveX: 100,
      moveY: 50,
      scale: 1.2,
      duration: 8,
      delay: 2,
    },
    {
      width: 55,
      height: 50,
      left: 75,
      top: 40,
      moveX: -80,
      moveY: -60,
      scale: 0.85,
      duration: 11,
      delay: 1.5,
    },
    {
      width: 40,
      height: 40,
      left: 85,
      top: 75,
      moveX: -50,
      moveY: 80,
      scale: 1.1,
      duration: 9,
      delay: 2.5,
    },
    {
      width: 50,
      height: 60,
      left: 15,
      top: 50,
      moveX: 70,
      moveY: -80,
      scale: 0.9,
      duration: 12,
      delay: 3,
    },
    {
      width: 65,
      height: 35,
      left: 60,
      top: 80,
      moveX: -90,
      moveY: -40,
      scale: 1.15,
      duration: 10,
      delay: 1,
    },
    {
      width: 45,
      height: 45,
      left: 40,
      top: 35,
      moveX: 60,
      moveY: 60,
      scale: 0.95,
      duration: 8,
      delay: 2,
    },
  ].map((shape, i) => (
    <motion.div
      key={i}
      className={`absolute ${
        i % 2 === 0
          ? "bg-primary/10"
          : "bg-primaryDark/10"
      } ${
        i % 3 === 0
          ? "rounded-full"
          : i % 3 === 1
          ? "rounded-lg"
          : "rounded-none rotate-45"
      }`}
      style={{
        width: `${shape.width}px`,
        height: `${shape.height}px`,
        left: `${shape.left}%`,
        top: `${shape.top}%`,
      }}
      animate={{
        x: [0, shape.moveX],
        y: [0, shape.moveY],
        rotate: [0, 360],
        scale: [1, shape.scale, 1],
        opacity: [0.1, 0.3, 0.1],
      }}
      transition={{
        duration: shape.duration,
        repeat: Infinity,
        delay: shape.delay,
        ease: "easeInOut",
      }}
    />
  ))}
</div>

      {/* Main Content Container */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-8">
        <div className="text-center max-w-lg w-full">
          
          {/* Profile Image with Animation */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring", stiffness: 100 }}
            className="mb-8 relative"
          >
            {/* Rotating Ring */}
            <motion.div
              className="absolute inset-0 w-32 h-32 mx-auto border-4 border-transparent bg-gradient-to-r from-primary via-purple-500 to-primaryDark rounded-full p-1"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              style={{ 
                background: "conic-gradient(from 0deg, transparent, #b63e96, #9333ea, #58e6d9, transparent)",
              }}
            >
              <div className="w-full h-full bg-gray-50 dark:bg-gray-900 rounded-full" />
            </motion.div>
            
            {/* Profile Image */}
            <motion.div 
              className="relative z-10 w-24 h-24 mx-auto rounded-full overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800"
              animate={{ 
                boxShadow: [
                  "0 0 0 0 rgba(182, 62, 150, 0.4)",
                  "0 0 0 20px rgba(182, 62, 150, 0)",
                  "0 0 0 0 rgba(182, 62, 150, 0)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Image
                src="/Pixar.png"
                alt="Jingyasa Rout"
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating Tech Icons */}
            <div className="absolute inset-0">
              {[
                { icon: "⚛️", delay: 0, radius: 70, speed: 8 },
                { icon: "💻", delay: 2, radius: 75, speed: -6 },
                { icon: "🚀", delay: 4, radius: 80, speed: 10 },
                { icon: "🎨", delay: 6, radius: 65, speed: -7 }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="absolute text-2xl"
                  style={{
                    left: "50%",
                    top: "50%",
                  }}
                  animate={{
                    x: [
                      Math.cos(0) * item.radius,
                      Math.cos(Math.PI * 2) * item.radius
                    ],
                    y: [
                      Math.sin(0) * item.radius,
                      Math.sin(Math.PI * 2) * item.radius
                    ],
                    rotate: [0, 360]
                  }}
                  transition={{
                    duration: item.speed,
                    repeat: Infinity,
                    delay: item.delay,
                    ease: "linear"
                  }}
                >
                  {item.icon}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Welcome Text */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-5xl font-bold mb-4">
              <span className="text-gray-900 dark:text-white">Welcome to</span>
              <br />
              <span className="bg-gradient-to-r from-primary via-purple-500 to-primaryDark bg-clip-text text-transparent">
                My Portfolio
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Jingyasa Priyadarsini Rout
            </p>
            <p className="text-base text-gray-500 dark:text-gray-500 mt-2">
              Full-Stack Developer & UI/UX Designer
            </p>
          </motion.div>

          {/* Modern Progress Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mb-8"
          >
            {/* Progress Ring */}
            <div className="relative w-32 h-32 mx-auto mb-6">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 128 128">
                {/* Background Circle */}
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-gray-200 dark:text-gray-700"
                />
                {/* Progress Circle */}
                <motion.circle
                  cx="64"
                  cy="64"
                  r="56"
                  fill="none"
                  stroke="url(#progressGradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: progress / 100 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{
                    strokeDasharray: "351.86", // 2 * π * 56
                    strokeDashoffset: `${351.86 * (1 - progress / 100)}`,
                  }}
                />
                <defs>
                  <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#b63e96" />
                    <stop offset="50%" stopColor="#9333ea" />
                    <stop offset="100%" stopColor="#58e6d9" />
                  </linearGradient>
                </defs>
              </svg>
              
              {/* Percentage Text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">
                  {Math.round(progress)}%
                </span>
              </div>
            </div>

            {/* Loading Step Text */}
            <motion.p
              key={loadingStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-lg text-gray-600 dark:text-gray-400 font-medium"
            >
              {loadingSteps[loadingStep]}
            </motion.p>
          </motion.div>

          {/* Modern Loading Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex justify-center items-center space-x-3"
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-gradient-to-r from-primary to-primaryDark rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
              />
            ))}
          </motion.div>

          {/* Bottom Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-12"
          >
            <p className="text-sm text-gray-400 dark:text-gray-500 italic">
              "Innovation distinguishes between a leader and a follower"
            </p>
            <p className="text-xs text-gray-300 dark:text-gray-600 mt-2">
              - Steve Jobs
            </p>
          </motion.div>
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-8 left-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-2 border-primary/20 rounded-lg"
        />
      </div>
      <div className="absolute bottom-8 right-8">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-2 border-primaryDark/20 rounded-full"
        />
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
