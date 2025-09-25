"use client";
import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export const useRouteTransition = () => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const navigateWithTransition = (url) => {
    setIsTransitioning(true);
    
    // Start transition immediately
    setTimeout(() => {
      router.push(url);
    }, 100); // Small delay to ensure transition starts
    
    // End transition after animation
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1000);
  };

  return { isTransitioning, navigateWithTransition };
};
