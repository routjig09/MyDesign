"use client";
import { createContext, useContext, useState, useEffect } from "react";

const LoadingContext = createContext();

export const LoadingProvider = ({ children }) => {
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    // Check if this is the first load (not a route change)
    const hasLoadedBefore = sessionStorage.getItem('hasLoadedBefore');
    
    if (!hasLoadedBefore) {
      // First time loading
      setIsInitialLoading(true);
      
      // Simulate loading time
      const loadingTimer = setTimeout(() => {
        setIsInitialLoading(false);
        setHasLoaded(true);
        sessionStorage.setItem('hasLoadedBefore', 'true');
      }, 2500); // 2.5 seconds loading time

      return () => clearTimeout(loadingTimer);
    } else {
      // Already loaded before, skip loading screen
      setIsInitialLoading(false);
      setHasLoaded(true);
    }
  }, []);

  return (
    <LoadingContext.Provider value={{ isInitialLoading, hasLoaded }}>
      {children}
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within a LoadingProvider');
  }
  return context;
};
