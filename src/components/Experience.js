"use client";
import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import LiIcon from "./LiIcon";

const Details = ({ position, company, companyLink, time, address, work }) => {
  const ref = useRef(null);
  return (
    <li
      ref={ref}
      className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-start justify-between md:w-[80%] sm:w-[90%] xs:w-[95%]"
    >
      <LiIcon reference={ref} />
      <motion.div
        initial={{ y: 50 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="w-full"
      >
        <h3 className="capitalize font-bold text-2xl text-gray-900 dark:text-white sm:text-xl xs:text-lg">
          {position}&nbsp;
          <a
            href={companyLink}
            target="_blank"
            className="text-primary dark:text-primaryDark capitalize hover:underline"
          >
            @{company}
          </a>
        </h3>
        <span className="capitalize font-medium text-gray-700 dark:text-gray-300 xs:text-sm">
          {time} | {address}
        </span>
        <p className="font-medium w-full text-gray-600 dark:text-gray-400 md:text-sm">
          {work}
        </p>
      </motion.div>
    </li>
  );
};

const Experience = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });

  return (
    <div className="my-64">
      <h2 className="font-bold text-8xl mb-32 w-full text-center text-gray-900 dark:text-white md:text-6xl xs:text-4xl md:mb-16">
        Experience
      </h2>

      <div ref={ref} className="w-[75%] mx-auto relative lg:w-[90%] md:w-full">
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute left-9 top-0 w-[4px] h-full bg-gray-900 dark:bg-white origin-top md:w-[2px] md:left-[30px] xs:left-[20px]"
        />

        <ul className="w-full flex flex-col items-start justify-between ml-4 xs:ml-2">
          <Details
            position="Java Development Intern"
            company="AICTE — Plasmid"
            companyLink="https://plasmid.ai"
            time="Aug 2024 - Oct 2024"
            address="Remote"
            work="UI Enhancement: Redesigned role-based portals with cleaner UI and validation, improving usability by 40%. Database Optimization: Optimized MySQL queries, reducing data retrieval time by 35%. Feature Development: Connected frontend modules with secure backend APIs."
          />

          <Details
            position="Software Development Virtual Experience"
            company="Forage - Accenture Nordics"
            companyLink="https://forage.com"
            time="June 2025"
            address="Remote"
            work="Data Analysis: Cleaned and modeled client datasets using SQL and Python. Project Management: Delivered client requirements within tight deadlines. Technical Presentation: Created data visualizations and technical presentations for stakeholders."
          />

          <Details
            position="Full-Stack Developer"
            company="Personal Projects"
            companyLink="https://github.com/routjig09"
            time="2021 - Present"
            address="Self-Employed"
            work="Developed multiple web applications using React.js, Node.js, and modern web technologies. Built AI-powered applications including face detection attendance system. Won hackathons and contributed to open-source projects."
          />
        </ul>
      </div>
    </div>
  );
};

export default Experience;
