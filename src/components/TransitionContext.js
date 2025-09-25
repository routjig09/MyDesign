"use client";
import React, { createContext, useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TransitionContext = createContext();

export const useTransition = () => {
  const context = useContext(TransitionContext);
  if (!context) {
    throw new Error('useTransition must be used within TransitionProvider');
  }
  return context;
};

export const TransitionProvider = ({ children }) => {
  const [isTransitioning, setIsTransitioning] = useState(false);

  const startTransition = async (navigationFn) => {
    setIsTransitioning(true);
    
    // Wait for transition to cover screen
    await new Promise(resolve => setTimeout(resolve, 400));
    
    // Navigate while covered
    navigationFn();
    
    // Brief pause then exit
    await new Promise(resolve => setTimeout(resolve, 50));
    
    setIsTransitioning(false);
  };

  return (
    <TransitionContext.Provider value={{ isTransitioning, startTransition }}>
      {children}
      
      <AnimatePresence>
        {isTransitioning && (
          <>
            <motion.div
              className="fixed top-0 bottom-0 right-full w-screen h-screen z-50 bg-primary"
              initial={{ x: "100%", width: "100%" }}
              animate={{ x: "0%", width: "0%" }}
              exit={{ x: ["0%", "100%"], width: ["0%", "100%"] }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />
            <motion.div
              className="fixed top-0 bottom-0 right-full w-screen h-screen z-40 bg-gray-50 dark:bg-gray-50"
              initial={{ x: "100%", width: "100%" }}
              animate={{ x: "0%", width: "0%" }}
              exit={{ x: ["0%", "100%"], width: ["0%", "100%"] }}
              transition={{ delay: 0.1, duration: 0.6, ease: "easeInOut" }}
            />
            <motion.div
              className="fixed top-0 bottom-0 right-full w-screen h-screen z-30 bg-gray-900 dark:bg-gray-900"
              initial={{ x: "100%", width: "100%" }}
              animate={{ x: "0%", width: "0%" }}
              exit={{ x: ["0%", "100%"], width: ["0%", "100%"] }}
              transition={{ delay: 0.2, duration: 0.6, ease: "easeInOut" }}
            />
          </>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
};
