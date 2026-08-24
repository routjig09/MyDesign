// "use client";
// import Link from "next/link";
// import Logo from "./Logo";
// import { usePathname } from "next/navigation";
// import { TwitterIcon, GithubIcon, LinkedInIcon, SunIcon, MoonIcon } from "./Icons";
// import { motion, AnimatePresence } from "framer-motion";
// import useThemeSwitcher from "./hooks/useThemeSwitcher";
// import { useState, useEffect } from "react";

// const CustomLink = ({ href, title, className = "" }) => {
//   const pathname = usePathname();

//   return (
//     <Link href={href} className={`${className} relative group`}>
//       {title}
//       <span
//         className={`h-[1px] inline-block bg-gray-900 dark:bg-gray-100 absolute left-0 -bottom-0.5 group-hover:w-full transition-[width] ease duration-300 ${
//           pathname === href ? "w-full" : "w-0"
//         }`}
//       >
//         &nbsp;
//       </span>
//     </Link>
//   );
// };

// const CustomMobileLink = ({ href, title, className = "", toggle, icon }) => {
//   const pathname = usePathname();

//   const handleClick = () => {
//     toggle();
//   };

//   return (
//     <motion.div
//       className="w-full"
//       whileHover={{ scale: 1.02 }}
//       whileTap={{ scale: 0.98 }}
//     >
//       <Link 
//         href={href} 
//         className={`${className} flex items-center space-x-4 w-full p-4 rounded-2xl transition-all duration-300 group ${
//           pathname === href 
//             ? "bg-primary/20 dark:bg-primaryDark/20 text-primary dark:text-primaryDark border border-primary/30 dark:border-primaryDark/30" 
//             : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
//         }`} 
//         onClick={handleClick}
//       >
//         <span className="text-2xl">{icon}</span>
//         <span className="font-semibold text-lg">{title}</span>
//         <span className="ml-auto text-primary dark:text-primaryDark opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//           →
//         </span>
//       </Link>
//     </motion.div>
//   );
// };

// const NavBar = () => {
//   const [mode, setMode] = useThemeSwitcher();
//   const [isOpen, setIsOpen] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const checkScreenSize = () => {
//       setIsMobile(window.innerWidth < 1024);
//     };

//     checkScreenSize();
//     window.addEventListener('resize', checkScreenSize);
    
//     return () => window.removeEventListener('resize', checkScreenSize);
//   }, []);

//   const handleClick = () => {
//     setIsOpen(!isOpen);
//   };

//   // Close mobile menu when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (isOpen && !event.target.closest('.mobile-menu') && !event.target.closest('.hamburger-button')) {
//         setIsOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, [isOpen]);

//   // Prevent body scroll when mobile menu is open
//   useEffect(() => {
//     if (isOpen && isMobile) {
//       document.body.style.overflow = 'hidden';
//     } else {
//       document.body.style.overflow = 'unset';
//     }

//     return () => {
//       document.body.style.overflow = 'unset';
//     };
//   }, [isOpen, isMobile]);

//   return (
//     <>
//       <header className="w-full px-5 py-8 font-medium flex items-center justify-between dark:text-gray-100 relative z-50 xl:px-24 lg:px-16 md:px-12 sm:px-8">
        
//         {/* Left side */}
//         {!isMobile ? (
//           // Desktop Navigation
//           <nav className="flex">
//             <CustomLink href="/" title="Home" className="mr-4" />
//             <CustomLink href="/about" title="About" className="mx-4" />
//             <CustomLink href="/projects" title="Projects" className="mx-4" />
//             <CustomLink href="/articles" title="Articles" className="ml-4" />
//           </nav>
//         ) : (
//           // Modern Mobile Hamburger
//           <motion.button 
//             className="hamburger-button relative w-10 h-10 flex flex-col justify-center items-center bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300" 
//             onClick={handleClick}
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             aria-label="Toggle mobile menu"
//           >
//             <span className={`bg-gray-900 dark:bg-gray-100 block transition-all duration-300 ease-out h-0.5 w-5 rounded-sm ${isOpen ? 'rotate-45 translate-y-0.5' : '-translate-y-1'}`}></span>
//             <span className={`bg-gray-900 dark:bg-gray-100 block transition-all duration-300 ease-out h-0.5 w-5 rounded-sm ${isOpen ? 'opacity-0' : 'opacity-100 my-1'}`}></span>
//             <span className={`bg-gray-900 dark:bg-gray-100 block transition-all duration-300 ease-out h-0.5 w-5 rounded-sm ${isOpen ? '-rotate-45 -translate-y-0.5' : 'translate-y-1'}`}></span>
//           </motion.button>
//         )}

//         {/* Logo - Always in center */}
//         <div className="absolute left-[50%] top-2 translate-x-[-50%]">
//           <Logo />
//         </div>

//         {/* Right side */}
//         {!isMobile ? (
//           // Desktop Social Icons & Theme Toggle
//           <nav className="flex items-center justify-center flex-wrap">
//             <motion.a
//               href="https://twitter.com"
//               target={"_blank"}
//               whileHover={{ y: -2 }}
//               whileTap={{ scale: 0.9 }}
//               className="w-6 mr-3"
//               aria-label="Twitter"
//             >
//               <TwitterIcon />
//             </motion.a>
//             <motion.a
//               href="https://github.com/routjig09"
//               target={"_blank"}
//               className="w-6 mx-3"
//               whileHover={{ y: -2 }}
//               whileTap={{ scale: 0.9 }}
//               aria-label="GitHub"
//             >
//               <GithubIcon />
//             </motion.a>
//             <motion.a
//               href="https://linkedin.com/in/jingyasha-rout"
//               target={"_blank"}
//               className="w-6 mx-3"
//               whileHover={{ y: -2 }}
//               whileTap={{ scale: 0.9 }}
//               aria-label="LinkedIn"
//             >
//               <LinkedInIcon />
//             </motion.a>

//             <motion.button
//               onClick={() => setMode(mode === "light" ? "dark" : "light")}
//               className={`ml-3 flex items-center justify-center rounded-full p-2 w-8 h-8 transition-all duration-300 ${
//                 mode === "light" ? "bg-gray-900 text-gray-100 hover:bg-gray-800" : "bg-gray-100 text-gray-900 hover:bg-gray-200"
//               }`}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               aria-label="Toggle theme"
//             >
//               {mode === "dark" ? 
//                 <SunIcon className="fill-gray-900 w-4 h-4" /> : 
//                 <MoonIcon className="fill-gray-100 w-4 h-4" />
//               }
//             </motion.button>
//           </nav>
//         ) : (
//           // Mobile Theme Toggle
//           <motion.button
//               onClick={() => setMode(mode === "light" ? "dark" : "light")}
//               className={`ml-3 flex items-center justify-center rounded-full p-2 w-8 h-8 transition-all duration-300 ${
//                 mode === "light" ? "bg-gray-900 text-gray-100 hover:bg-gray-800" : "bg-gray-100 text-gray-900 hover:bg-gray-200"
//               }`}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               aria-label="Toggle theme"
//             >
//               {mode === "dark" ? 
//                 <SunIcon className="fill-gray-900 w-4 h-4" /> : 
//                 <MoonIcon className="fill-gray-100 w-4 h-4" />
//               }
//             </motion.button>
//         )}
//       </header>

//       {/* Modern Mobile Menu Overlay */}
//       <AnimatePresence>
//         {isOpen && isMobile && (
//           <>
//             {/* Backdrop */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
//               onClick={() => setIsOpen(false)}
//             />

//             {/* Mobile Menu Panel */}
//             <motion.div
//               initial={{ x: "-100%", opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               exit={{ x: "-100%", opacity: 0 }}
//               transition={{ type: "spring", damping: 25, stiffness: 200 }}
//               className="mobile-menu fixed top-0 left-0 h-full w-80 bg-white dark:bg-gray-900 z-50 shadow-2xl border-r border-gray-200 dark:border-gray-700"
//             >
//               {/* Menu Header */}
//               <div className="p-6 border-b border-gray-200 dark:border-gray-700">
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center space-x-3">
//                     <div className="w-10 h-10 bg-gradient-to-r from-primary to-primaryDark rounded-2xl flex items-center justify-center">
//                       <span className="text-white dark:text-gray-900 font-bold text-lg">JR</span>
//                     </div>
//                     <div>
//                       <h3 className="font-bold text-gray-900 dark:text-gray-100">Jingyasa Rout</h3>
//                       <p className="text-sm text-gray-500 dark:text-gray-400">Full-Stack Developer</p>
//                     </div>
//                   </div>
//                   <motion.button
//                     onClick={() => setIsOpen(false)}
//                     className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                   >
//                     <svg className="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                     </svg>
//                   </motion.button>
//                 </div>
//               </div>

//               {/* Navigation Links */}
//               <div className="p-6 space-y-4">
//                 <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
//                   Navigation
//                 </h4>
//                 <CustomMobileLink href="/" title="Home" toggle={handleClick} icon="🏠" />
//                 <CustomMobileLink href="/about" title="About" toggle={handleClick} icon="👨‍💻" />
//                 <CustomMobileLink href="/projects" title="Projects" toggle={handleClick} icon="💼" />
//                 <CustomMobileLink href="/articles" title="Articles" toggle={handleClick} icon="📝" />
//               </div>

//               {/* Social Links & Actions */}
//               <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
//                 <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
//                   Connect
//                 </h4>
                
//                 {/* Social Icons */}
//                 <div className="flex items-center justify-center space-x-4 mb-4">
//                   <motion.a
//                     href="https://twitter.com"
//                     target="_blank"
//                     className="p-3 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
//                     whileHover={{ scale: 1.05, y: -2 }}
//                     whileTap={{ scale: 0.95 }}
//                   >
//                     <TwitterIcon className="w-5 h-5" />
//                   </motion.a>
//                   <motion.a
//                     href="https://github.com/routjig09"
//                     target="_blank"
//                     className="p-3 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
//                     whileHover={{ scale: 1.05, y: -2 }}
//                     whileTap={{ scale: 0.95 }}
//                   >
//                     <GithubIcon className="w-5 h-5" />
//                   </motion.a>
//                   <motion.a
//                     href="https://linkedin.com/in/jingyasha-rout"
//                     target="_blank"
//                     className="p-3 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
//                     whileHover={{ scale: 1.05, y: -2 }}
//                     whileTap={{ scale: 0.95 }}
//                   >
//                     <LinkedInIcon className="w-5 h-5" />
//                   </motion.a>
//                 </div>

//                 {/* CTA Button */}
//                 <motion.a
//                   href="mailto:routjig09@gmail.com"
//                   className="w-full bg-gradient-to-r from-primary to-primaryDark text-white dark:text-gray-900 py-3 px-6 rounded-2xl font-semibold text-center block shadow-lg hover:shadow-xl transition-all duration-300"
//                   whileHover={{ scale: 1.02 }}
//                   whileTap={{ scale: 0.98 }}
//                 >
//                   Let's Work Together 🚀
//                 </motion.a>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default NavBar;




"use client";
import Link from "next/link";
import Logo from "./Logo";
import { usePathname } from "next/navigation";
import { TwitterIcon, GithubIcon, LinkedInIcon, SunIcon, MoonIcon } from "./Icons";
import { motion, AnimatePresence } from "framer-motion";
import useThemeSwitcher from "./hooks/useThemeSwitcher";
import { useState, useEffect, useRef } from "react";

const CustomLink = ({ href, title, className = "" }) => {
  const pathname = usePathname();

  return (
    <Link href={href} className={`${className} relative group`}>
      {title}
      <span
        className={`h-[1px] inline-block bg-gray-900 dark:bg-gray-100 absolute left-0 -bottom-0.5 group-hover:w-full transition-[width] ease duration-300 ${
          pathname === href ? "w-full" : "w-0"
        }`}
      >
        &nbsp;
      </span>
    </Link>
  );
};

const CustomMobileLink = ({ href, title, className = "", toggle, icon }) => {
  const pathname = usePathname();

  const handleClick = () => {
    toggle();
  };

  return (
    <motion.div
      className="w-full"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Link 
        href={href} 
        className={`${className} flex items-center space-x-4 w-full p-4 rounded-2xl transition-all duration-300 group ${
          pathname === href 
            ? "bg-primary/20 dark:bg-primaryDark/20 text-primary dark:text-primaryDark border border-primary/30 dark:border-primaryDark/30" 
            : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
        }`} 
        onClick={handleClick}
      >
        <span className="text-2xl">{icon}</span>
        <span className="font-semibold text-lg">{title}</span>
        <span className="ml-auto text-primary dark:text-primaryDark opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          →
        </span>
      </Link>
    </motion.div>
  );
};

const NavBar = () => {
  const [mode, setMode] = useThemeSwitcher();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const desktopButtonRef = useRef(null);
  const mobileButtonRef = useRef(null);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  // Enhanced theme toggle with icon-based ripple animation
  const handleThemeToggle = async () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    
    // Get the current theme button position
    const currentButton = isMobile ? mobileButtonRef.current : desktopButtonRef.current;
    if (!currentButton) return;
    
    const rect = currentButton.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Create ripple effect from icon position
    const createRippleFromIcon = () => {
      const ripple = document.createElement('div');
      ripple.className = 'theme-ripple';
      
      // Calculate the maximum distance to cover the entire viewport
      const maxDistance = Math.max(
        Math.sqrt(Math.pow(centerX, 2) + Math.pow(centerY, 2)),
        Math.sqrt(Math.pow(window.innerWidth - centerX, 2) + Math.pow(centerY, 2)),
        Math.sqrt(Math.pow(centerX, 2) + Math.pow(window.innerHeight - centerY, 2)),
        Math.sqrt(Math.pow(window.innerWidth - centerX, 2) + Math.pow(window.innerHeight - centerY, 2))
      );
      
      const styles = `
        position: fixed;
        top: ${centerY}px;
        left: ${centerX}px;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: ${mode === 'light' ? '#1f2937' : '#f9fafb'};
        transform: translate(-50%, -50%);
        z-index: 9999;
        pointer-events: none;
        transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        opacity: 0.95;
      `;
      
      ripple.style.cssText = styles;
      document.body.appendChild(ripple);
      
      // Trigger animation from icon position
      requestAnimationFrame(() => {
        const finalSize = maxDistance * 2.5; // Ensure full coverage
        ripple.style.width = `${finalSize}px`;
        ripple.style.height = `${finalSize}px`;
      });
      
      // Change theme after animation reaches halfway
      setTimeout(() => {
        setMode(mode === "light" ? "dark" : "light");
      }, 500);
      
      // Clean up
      setTimeout(() => {
        if (document.body.contains(ripple)) {
          document.body.removeChild(ripple);
        }
        setIsAnimating(false);
      }, 1000);
    };

    createRippleFromIcon();
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('.mobile-menu') && !event.target.closest('.hamburger-button')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen && isMobile) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, isMobile]);

  return (
    <>
      <header className="w-full px-5 py-8 font-medium flex items-center justify-between dark:text-gray-100 relative z-50 xl:px-24 lg:px-16 md:px-12 sm:px-8 transition-colors duration-700">
        
        {/* Left side */}
        {!isMobile ? (
          // Desktop Navigation
          <nav className="flex">
            <CustomLink href="/" title="Home" className="mr-4" />
            <CustomLink href="/about" title="About" className="mx-4" />
            <CustomLink href="/projects" title="Projects" className="mx-4" />
            <CustomLink href="/articles" title="Articles" className="ml-4" />
          </nav>
        ) : (
          // Modern Mobile Hamburger
          <motion.button 
            className="hamburger-button relative w-10 h-10 flex flex-col justify-center items-center bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300" 
            onClick={handleClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle mobile menu"
          >
            <span className={`bg-gray-900 dark:bg-gray-100 block transition-all duration-300 ease-out h-0.5 w-5 rounded-sm ${isOpen ? 'rotate-45 translate-y-0.5' : '-translate-y-1'}`}></span>
            <span className={`bg-gray-900 dark:bg-gray-100 block transition-all duration-300 ease-out h-0.5 w-5 rounded-sm ${isOpen ? 'opacity-0' : 'opacity-100 my-1'}`}></span>
            <span className={`bg-gray-900 dark:bg-gray-100 block transition-all duration-300 ease-out h-0.5 w-5 rounded-sm ${isOpen ? '-rotate-45 -translate-y-0.5' : 'translate-y-1'}`}></span>
          </motion.button>
        )}

        {/* Logo - Always in center */}
        <div className="absolute left-[50%] top-2 translate-x-[-50%]">
          <Logo />
        </div>

        {/* Right side */}
        {!isMobile ? (
          // Desktop Social Icons & Theme Toggle
          <nav className="flex items-center justify-center flex-wrap">
            <motion.a
              href="https://x.com/JigyanshaRout"
              target={"_blank"}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="w-6 mr-3"
              aria-label="X"
            >
              <TwitterIcon />
            </motion.a>
            <motion.a
              href="https://github.com/routjig09"
              target={"_blank"}
              className="w-6 mx-3"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.9 }}
              aria-label="GitHub"
            >
              <GithubIcon />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/jingyasa-priyadarsini-rout/"
              target={"_blank"}
              className="w-6 mx-3"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.9 }}
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </motion.a>

            {/* Enhanced Desktop Theme Toggle */}
            <motion.button
              ref={desktopButtonRef}
              onClick={handleThemeToggle}
              disabled={isAnimating}
              className={`ml-3 flex items-center justify-center rounded-full p-2 w-8 h-8 transition-all duration-700 relative overflow-hidden shadow-lg ${
                mode === "light" 
                  ? "bg-gray-900 text-gray-100 hover:bg-gray-800 shadow-gray-900/20" 
                  : "bg-gray-100 text-gray-900 hover:bg-gray-200 shadow-gray-100/20"
              } ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer hover:shadow-xl'}`}
              whileHover={{ scale: isAnimating ? 1 : 1.1 }}
              whileTap={{ scale: isAnimating ? 1 : 0.9 }}
              animate={{ 
                rotate: isAnimating ? [0, 180, 360] : 0,
                scale: isAnimating ? [1, 1.3, 1.1, 1] : 1,
              }}
              transition={{ 
                rotate: { duration: 1, ease: "easeInOut" },
                scale: { duration: 1, times: [0, 0.3, 0.7, 1], ease: "easeInOut" }
              }}
              aria-label="Toggle theme"
            >
              {/* Pulsing Ring Effect */}
              {isAnimating && (
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-current"
                  initial={{ scale: 1, opacity: 1 }}
                  animate={{ scale: 3, opacity: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              )}
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                  transition={{ duration: 0.5, ease: "backOut" }}
                >
                  {mode === "dark" ? 
                    <SunIcon className="fill-gray-900 w-4 h-4" /> : 
                    <MoonIcon className="fill-gray-100 w-4 h-4" />
                  }
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </nav>
        ) : (
          // Enhanced Mobile Theme Toggle
          <motion.button
            ref={mobileButtonRef}
            onClick={handleThemeToggle}
            disabled={isAnimating}
            className={`ml-3 flex items-center justify-center rounded-full p-2 w-8 h-8 transition-all duration-700 relative overflow-hidden shadow-lg ${
              mode === "light" 
                ? "bg-gray-900 text-gray-100 hover:bg-gray-800 shadow-gray-900/20" 
                : "bg-gray-100 text-gray-900 hover:bg-gray-200 shadow-gray-100/20"
            } ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer hover:shadow-xl'}`}
            whileHover={{ scale: isAnimating ? 1 : 1.1 }}
            whileTap={{ scale: isAnimating ? 1 : 0.9 }}
            animate={{ 
              rotate: isAnimating ? [0, 180, 360] : 0,
              scale: isAnimating ? [1, 1.3, 1.1, 1] : 1,
            }}
            transition={{ 
              rotate: { duration: 1, ease: "easeInOut" },
              scale: { duration: 1, times: [0, 0.3, 0.7, 1], ease: "easeInOut" }
            }}
            aria-label="Toggle theme"
          >
            {/* Pulsing Ring Effect */}
            {isAnimating && (
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-current"
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 3, opacity: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            )}
            
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                transition={{ duration: 0.5, ease: "backOut" }}
              >
                {mode === "dark" ? 
                  <SunIcon className="fill-gray-900 w-4 h-4" /> : 
                  <MoonIcon className="fill-gray-100 w-4 h-4" />
                }
              </motion.div>
            </AnimatePresence>
          </motion.button>
        )}
      </header>

      {/* Modern Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && isMobile && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "-100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="mobile-menu fixed top-0 left-0 h-full w-80 bg-white dark:bg-gray-900 z-50 shadow-2xl border-r border-gray-200 dark:border-gray-700 transition-colors duration-700"
            >
              {/* Menu Header */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 transition-colors duration-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-primary to-primaryDark rounded-2xl flex items-center justify-center">
                      <span className="text-white dark:text-gray-900 font-bold text-lg">JR</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-gray-100 transition-colors duration-300">Jingyasa Rout</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">Full-Stack Developer</p>
                    </div>
                  </div>
                  <motion.button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg className="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </motion.button>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="p-6 space-y-4">
                <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 transition-colors duration-300">
                  Navigation
                </h4>
                <CustomMobileLink href="/" title="Home" toggle={handleClick} icon="🏠" />
                <CustomMobileLink href="/about" title="About" toggle={handleClick} icon="👨‍💻" />
                <CustomMobileLink href="/projects" title="Projects" toggle={handleClick} icon="💼" />
                <CustomMobileLink href="/articles" title="Articles" toggle={handleClick} icon="📝" />
              </div>

              {/* Social Links & Actions */}
              <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 transition-colors duration-700">
                <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 transition-colors duration-300">
                  Connect
                </h4>
                
                {/* Social Icons */}
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <motion.a
                    href="https://x.com/JigyanshaRout"
                    target="_blank"
                    className="p-3 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <TwitterIcon className="w-5 h-5" />
                  </motion.a>
                  <motion.a
                    href="https://github.com/routjig09"
                    target="_blank"
                    className="p-3 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <GithubIcon className="w-5 h-5" />
                  </motion.a>
                  <motion.a
                    href="https://www.linkedin.com/in/jingyasa-priyadarsini-rout/"
                    target="_blank"
                    className="p-3 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <LinkedInIcon className="w-5 h-5" />
                  </motion.a>
                </div>

                {/* CTA Button */}
                <motion.a
                  href="mailto:routjig09@gmail.com"
                  className="w-full bg-gradient-to-r from-primary to-primaryDark text-white dark:text-gray-900 py-3 px-6 rounded-2xl font-semibold text-center block shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Let's Work Together 🚀
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
