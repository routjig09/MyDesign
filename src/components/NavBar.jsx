"use client";
import Link from "next/link";
import Logo from "./Logo";
import { usePathname } from "next/navigation";
import { TwitterIcon, GithubIcon, LinkedInIcon, SunIcon, MoonIcon } from "./Icons";
import { motion } from "framer-motion";
import useThemeSwitcher from "./hooks/useThemeSwitcher";
import { useState, useEffect } from "react";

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

const CustomMobileLink = ({ href, title, className = "", toggle }) => {
  const pathname = usePathname();

  const handleClick = () => {
    toggle();
  };

  return (
    <Link href={href} className={`${className} relative group text-gray-100 dark:text-gray-900 my-2`} onClick={handleClick}>
      {title}
      <span
        className={`h-[1px] inline-block bg-gray-100 dark:bg-gray-900 absolute left-0 -bottom-0.5 group-hover:w-full transition-[width] ease duration-300 ${
          pathname === href ? "w-full" : "w-0"
        }`}
      >
        &nbsp;
      </span>
    </Link>
  );
};

const NavBar = () => {
  const [mode, setMode] = useThemeSwitcher();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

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

  return (
    <header className="w-full px-32 py-8 font-medium flex items-center justify-between dark:text-gray-100 relative z-10 xl:px-24 lg:px-16 md:px-12 sm:px-8">
      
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
        // Mobile Hamburger
        <button 
          className="flex flex-col justify-center items-center" 
          onClick={handleClick}
          aria-label="Toggle mobile menu"
        >
          <span className={`bg-gray-900 dark:bg-gray-100 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
          <span className={`bg-gray-900 dark:bg-gray-100 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`bg-gray-900 dark:bg-gray-100 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
        </button>
      )}

      {/* Right side */}
      {!isMobile ? (
        // Desktop Social Icons
        <nav className="flex items-center justify-center flex-wrap">
          <motion.a
            href="https://twitter.com"
            target={"_blank"}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="w-6 mr-3"
            aria-label="Twitter"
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
            href="https://linkedin.com/in/jingyasha-rout"
            target={"_blank"}
            className="w-6 mx-3"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.9 }}
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </motion.a>

          <button
            onClick={() => setMode(mode === "light" ? "dark" : "light")}
            className={`ml-3 flex items-center justify-center rounded-full p-1 w-6 h-6 ${
              mode === "light" ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-gray-900"
            }`}
            aria-label="Toggle theme"
          >
            {mode === "dark" ? 
              <SunIcon className="fill-gray-900 w-4 h-4" /> : 
              <MoonIcon className="fill-gray-900 w-4 h-4" />
            }
          </button>
        </nav>
      ) : (
        // Mobile - empty space for balance
        <div style={{ width: '24px' }}></div>
      )}

      {/* Logo - Always in center */}
      <div className="absolute left-[50%] top-2 translate-x-[-50%]">
        <Logo />
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && isMobile && (
        <motion.div
          initial={{ scale: 0, opacity: 0, x: "-50%", y: "-50%" }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="min-w-[70vw] flex flex-col justify-center items-center fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 bg-gray-900/90 dark:bg-gray-100/75 rounded-lg backdrop-blur-md py-32"
        >
          <nav className="flex items-center flex-col justify-center">
            <CustomMobileLink href="/" title="Home" className="" toggle={handleClick} />
            <CustomMobileLink href="/about" title="About" className="" toggle={handleClick} />
            <CustomMobileLink href="/projects" title="Projects" className="" toggle={handleClick} />
            <CustomMobileLink href="/articles" title="Articles" className="" toggle={handleClick} />
          </nav>

          <nav className="flex items-center justify-center flex-wrap mt-2">
            <motion.a
              href="https://twitter.com"
              target={"_blank"}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="w-6 mr-3 sm:mx-1"
            >
              <TwitterIcon />
            </motion.a>
            <motion.a
              href="https://github.com/routjig09"
              target={"_blank"}
              className="w-6 mx-3 bg-gray-100 rounded-full dark:bg-gray-900 sm:mx-1"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <GithubIcon />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/jingyasha-rout"
              target={"_blank"}
              className="w-6 mx-3 sm:mx-1"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <LinkedInIcon />
            </motion.a>

            <button
              onClick={() => setMode(mode === "light" ? "dark" : "light")}
              className={`ml-3 flex items-center justify-center rounded-full p-1 ${mode === "light" ? "bg-gray-100 text-gray-900" : "bg-gray-900 text-gray-100"} sm:mx-1`}
            >
              {mode === "dark" ? <SunIcon className={"fill-gray-900"} /> : <MoonIcon className={"fill-gray-900"} />}
            </button>
          </nav>
        </motion.div>
      )}
    </header>
  );
};

export default NavBar;
