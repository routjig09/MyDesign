"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

const Footer = () => {
  const [windowWidth, setWindowWidth] = useState(0);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Check for dark mode
    const checkDarkMode = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    checkDarkMode();
    
    // Watch for changes to dark mode
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, { 
      attributes: true, 
      attributeFilter: ['class'] 
    });

    return () => observer.disconnect();
  }, []);

  const isDesktop = windowWidth >= 1024;

  return (
    <footer 
      style={{
        width: '100%',
        borderTop: `2px solid ${isDark ? '#f3f4f6' : '#1f2937'}`,
        fontWeight: '500',
        fontSize: '18px',
        color: isDark ? '#f3f4f6' : '#1f2937',
      }}
    >
      <div 
        style={{
          width: '100%',
          padding: isDesktop ? '32px 128px' : '24px 32px',
          backgroundColor: isDark ? '#111827' : '#f9fafb',
        }}
      >
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            flexDirection: isDesktop ? 'row' : 'column',
            justifyContent: isDesktop ? 'space-between' : 'center',
            gap: isDesktop ? '0' : '8px',
          }}
        >
          <span>
            {new Date().getFullYear()} &copy; All Rights Reserved.
          </span>

          <div 
            style={{
              display: 'flex',
              alignItems: 'center',
              paddingTop: isDesktop ? '0' : '8px',
              paddingBottom: isDesktop ? '0' : '8px',
            }}
          >
            Build with <span className="text-primary dark:text-primaryDark text-2xl px-1">&#9825;</span>
            by&nbsp;
            <Link
              href="https://github.com/routjig09"
              target={"_blank"}
              style={{ 
                color: 'inherit',
                textDecoration: 'underline',
                textUnderlineOffset: '2px'
              }}
            >
              Jingyasha
            </Link>
          </div>

          <Link
            href="mailto:routjig09@gmail.com"
            target={"_blank"}
            style={{ 
              color: 'inherit',
              textDecoration: 'underline',
              textUnderlineOffset: '2px'
            }}
          >
            Say hello
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
