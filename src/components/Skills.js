"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const skillsData = [
  { name: "JavaScript", level: 95, icon: "⚡" },
  { name: "React", level: 92, icon: "⚛️" },
  { name: "Next.js", level: 88, icon: "🚀" },
  { name: "Node.js", level: 85, icon: "🌟" },
  { name: "Python", level: 80, icon: "🐍" },
  { name: "TypeScript", level: 87, icon: "📘" },
  { name: "MongoDB", level: 82, icon: "🍃" },
  { name: "CSS", level: 90, icon: "🎨" },
  { name: "HTML", level: 95, icon: "🏗️" },
  { name: "Tailwind", level: 85, icon: "💨" },
  { name: "Git", level: 88, icon: "🔧" },
  { name: "Figma", level: 75, icon: "🎯" },
];

const SkillCard = ({ skill, index }) => (
  <motion.div
    className="group p-6 bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl border border-gray-200/20 dark:border-gray-700/50 hover:bg-white/20 dark:hover:bg-gray-700/70 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    viewport={{ once: true }}
    whileHover={{ y: -5 }}
  >
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center space-x-3">
        <span className="text-2xl">{skill.icon}</span>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-lg">
          {skill.name}
        </h3>
      </div>
      <span className="text-primary dark:text-primaryDark font-bold text-sm">
        {skill.level}%
      </span>
    </div>
    
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
      <motion.div
        className="h-full bg-gradient-to-r from-primary to-purple-500 dark:from-primaryDark dark:to-cyan-400 rounded-full"
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        transition={{ duration: 1.5, delay: index * 0.1 }}
        viewport={{ once: true }}
      />
    </div>
  </motion.div>
);

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  
  const categories = ["all", "frontend", "backend", "tools"];
  
  const filterSkills = (category) => {
    switch (category) {
      case "frontend":
        return skillsData.filter(skill => 
          ["JavaScript", "React", "Next.js", "CSS", "HTML", "Tailwind", "TypeScript"].includes(skill.name)
        );
      case "backend":
        return skillsData.filter(skill => 
          ["Node.js", "Python", "MongoDB"].includes(skill.name)
        );
      case "tools":
        return skillsData.filter(skill => 
          ["Git", "Figma"].includes(skill.name)
        );
      default:
        return skillsData;
    }
  };

  const filteredSkills = filterSkills(activeCategory);

  return (
    <div className="w-full py-32 lg:py-24 md:py-16">
      {/* Header */}
      <div className="text-center mb-16">
        <motion.h2 
          className="font-bold text-8xl text-gray-900 dark:text-gray-100 md:text-6xl sm:text-4xl mb-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Skills & Expertise
        </motion.h2>
        <motion.p
          className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto md:text-lg sm:text-base"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Technologies and tools I work with to bring ideas to life
        </motion.p>
      </div>

      {/* Category Filter */}
      <motion.div
        className="flex justify-center mb-12 space-x-4 flex-wrap gap-2"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
      >
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 capitalize ${
              activeCategory === category
                ? "bg-primary text-white dark:bg-primaryDark dark:text-gray-900 shadow-lg scale-105"
                : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            {category}
          </button>
        ))}
      </motion.div>

      {/* Skills Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto"
        layout
      >
        {filteredSkills.map((skill, index) => (
          <SkillCard key={skill.name} skill={skill} index={index} />
        ))}
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="text-center p-8 bg-gradient-to-br from-primary/10 to-purple-500/10 dark:from-primaryDark/10 dark:to-cyan-400/10 rounded-2xl border border-primary/20 dark:border-primaryDark/20">
          <div className="text-4xl font-bold text-primary dark:text-primaryDark mb-2">12+</div>
          <div className="text-gray-600 dark:text-gray-400 font-medium">Technologies</div>
        </div>
        <div className="text-center p-8 bg-gradient-to-br from-primary/10 to-purple-500/10 dark:from-primaryDark/10 dark:to-cyan-400/10 rounded-2xl border border-primary/20 dark:border-primaryDark/20">
          <div className="text-4xl font-bold text-primary dark:text-primaryDark mb-2">2+</div>
          <div className="text-gray-600 dark:text-gray-400 font-medium">Years Experience</div>
        </div>
        <div className="text-center p-8 bg-gradient-to-br from-primary/10 to-purple-500/10 dark:from-primaryDark/10 dark:to-cyan-400/10 rounded-2xl border border-primary/20 dark:border-primaryDark/20">
          <div className="text-4xl font-bold text-primary dark:text-primaryDark mb-2">10+</div>
          <div className="text-gray-600 dark:text-gray-400 font-medium">Projects Built</div>
        </div>
      </motion.div>
    </div>
  );
};

export default Skills;
