'use client';

import { useRef } from 'react';
import { TransitionRouter } from 'next-transition-router';
import { animate } from 'framer-motion/dom';

export default function Providers({ children }) {
  const wrapperRef = useRef(null);

  return (
    <TransitionRouter
      auto
      leave={(next) => {
        // Show transition effect and then navigate
        const transitionElement = document.createElement('div');
        transitionElement.style.cssText = `
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: #B63E96;
          z-index: 100;
          transform: translateX(100%);
        `;
        document.body.appendChild(transitionElement);
        
        animate(
          transitionElement,
          { x: ["100%", "0%"] },
          { 
            duration: 0.8, 
            ease: "easeInOut",
            onComplete: () => {
              next();
              // Remove element after navigation completes + exit animation
              setTimeout(() => {
                if (document.body.contains(transitionElement)) {
                  document.body.removeChild(transitionElement);
                }
              }, 200); // Just a small delay instead of 800ms
            }
          }
        );
      }}
      enter={(next) => {
        // Page has loaded, complete transition quickly
        next();
      }}
    >
      <div ref={wrapperRef}>{children}</div>
    </TransitionRouter>
  );
}
