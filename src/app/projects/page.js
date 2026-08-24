"use client";
import AnimatedText from "../../components/AnimatedText";
import { GithubIcon, ExternalLinkIcon } from "../../components/Icons";
import Layout from "../../components/Layout";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const FramerImage = motion(Image);

// Tech stack badges component
const TechBadge = ({ tech }) => (
  <span className="px-3 py-1 bg-primary/10 dark:bg-primaryDark/10 text-primary dark:text-primaryDark rounded-full text-sm font-medium border border-primary/20 dark:border-primaryDark/20">
    {tech}
  </span>
);

const FeaturedProject = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article 
      className="group relative overflow-hidden rounded-3xl bg-white dark:bg-gray-800 shadow-2xl hover:shadow-3xl transition-all duration-500 border border-gray-100 dark:border-gray-700"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 dark:from-primaryDark/5 dark:to-cyan-400/5" />
      
      <div className="relative grid lg:grid-cols-2 gap-8 p-8 lg:p-12">
        {/* Project Image */}
        <div className="relative overflow-hidden rounded-2xl group-hover:scale-[1.02] transition-transform duration-500">
          <FramerImage
            src={project.image}
            alt={project.title}
            width={600}
            height={400}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Achievement Badge Overlay */}
          {project.achievement && (
            <div className="absolute top-4 left-4 bg-green-500/90 text-white px-3 py-1 rounded-full text-xs font-bold">
              🏆 {project.achievement}
            </div>
          )}
        </div>

        {/* Project Details */}
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <motion.span 
              className="inline-block px-4 py-2 bg-primary text-white dark:bg-primaryDark dark:text-gray-900 rounded-full text-sm font-semibold mb-4"
              whileHover={{ scale: 1.05 }}
            >
              {project.type}
            </motion.span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4 group-hover:text-primary dark:group-hover:text-primaryDark transition-colors duration-300">
              {project.title}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              {project.summary}
            </p>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <TechBadge key={tech} tech={tech} />
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            {project.link !== "#" && (
              <Link
                href={project.link}
                target="_blank"
                className="group flex items-center space-x-2 bg-primary hover:bg-primary/90 dark:bg-primaryDark dark:hover:bg-primaryDark/90 text-white dark:text-gray-900 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <span>View Live</span>
                <ExternalLinkIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            )}
            <Link
              href={project.github}
              target="_blank"
              className="flex items-center space-x-2 border-2 border-gray-300 dark:border-gray-600 hover:border-primary dark:hover:border-primaryDark text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primaryDark px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
            >
              <GithubIcon className="w-5 h-5" />
              <span>Code</span>
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const RegularProject = ({ project, index }) => {
  return (
    <motion.article
      className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-700 hover:border-primary/30 dark:hover:border-primaryDark/30"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      {/* Project Image */}
      <div className="relative overflow-hidden h-48">
        <FramerImage
          src={project.image}
          alt={project.title}
          width={400}
          height={250}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Achievement Badge */}
        {project.achievement && (
          <div className="absolute top-3 left-3 bg-green-500/90 text-white px-2 py-1 rounded-md text-xs font-bold">
            ✨ {project.achievement}
          </div>
        )}
        
        {/* Overlay buttons */}
        <div className="absolute inset-0 flex items-center justify-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.link !== "#" && (
            <Link
              href={project.link}
              target="_blank"
              className="bg-white/90 hover:bg-white text-gray-900 p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300"
            >
              <ExternalLinkIcon className="w-5 h-5" />
            </Link>
          )}
          <Link
            href={project.github}
            target="_blank"
            className="bg-white/90 hover:bg-white text-gray-900 p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300"
          >
            <GithubIcon className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Project Details */}
      <div className="p-6">
        <span className="text-primary dark:text-primaryDark text-sm font-semibold uppercase tracking-wide">
          {project.type}
        </span>
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mt-2 mb-3 group-hover:text-primary dark:group-hover:text-primaryDark transition-colors duration-300">
          {project.title}
        </h3>
        
        {project.technologies && (
          <div className="flex flex-wrap gap-1 mb-4">
            {project.technologies.slice(0, 3).map((tech) => (
              <TechBadge key={tech} tech={tech} />
            ))}
            {project.technologies.length > 3 && (
              <span className="text-gray-500 dark:text-gray-400 text-sm">+{project.technologies.length - 3}</span>
            )}
          </div>
        )}

        <div className="flex items-center justify-between">
          {project.link !== "#" ? (
            <Link
              href={project.link}
              target="_blank"
              className="text-primary dark:text-primaryDark font-semibold hover:underline"
            >
              View Project
            </Link>
          ) : (
            <span className="text-gray-400 dark:text-gray-500 font-medium">
              In Development
            </span>
          )}
          <div className="flex space-x-2">
            <Link
              href={project.github}
              target="_blank"
              className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primaryDark transition-colors duration-300"
            >
              <GithubIcon className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  // Featured projects from your resume with real images
  const featuredProjects = [
    {
      type: "Participant",
      title: "Finance Tracker Website",
      summary: "React.js + Node.js application to manage income and expenses with real-time updates. Built during PRASUNETHON Hackathon with a clean, responsive UI design.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80", // Finance/Money management
      link: "https://finance-track-app-sage.vercel.app/",
      github: "https://github.com/routjig09/finance-track-App",
      technologies: ["React.js", "Node.js", "MySQL", "Next.js", "Neon", "shadcn/ui"],

    },
    {
      type: "AI/ML Project",
      title: "Face Detection Attendance System",
      summary: "AI-driven attendance system using Python and OpenCV. Reduced manual processing time by 80% with automated face recognition technology and real-time tracking.",
      image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80", // AI/Face recognition
      link: "#",
      github: "https://github.com/routjig09/face-detection-attendance",
      technologies: ["Python", "OpenCV", "Face Recognition", "Machine Learning", "SQLite"],
      achievement: "80% Efficiency Boost"
    }
  ];

  // Regular projects from your resume with real images
  const regularProjects = [
    {
      type: "Full-Stack Project",
      title: "My Recipe Finder",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80", // Team/Business meeting
      link: "https://my-recipe-finder-4bq8.vercel.app/",
      github: "https://github.com/routjig09/MyRecipeFinder",
      technologies: ["React.js 18", "PostCSS + Autoprefixer", "React DOM", "REST API", "JavaScript (ES6+)", ""],
      achievement: "Role-based dashboards"
    },
    {
      type: "Internship Program",
      title: "Walmart Software Engineering Simulation",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80", // Analytics/Dashboard
      link: "https://www.theforage.com/simulations/walmart/software-engineering-fceb/completed",
      github: "https://github.com/routjig09?tab=repositories",
      technologies: ["Java", "MySQL", "SpringBoot", "REST APIs", "postman","Restful APIs"],
      achievement: "40% Usability Boost"
    },
    {
      type: "Web App",
      title: "Portfolio Website",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80", // Portfolio/Design
      link: "https://jingyasa-portfolio.vercel.app",
      github: "https://github.com/routjig09/portfolio-nextjs",
      technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "React.js"]
    },
    {
      type: "Internship Program",
      title: "Accenture Virtual Project",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80", // Business/Corporate
      link: "https://www.theforage.com/simulations/accenture-nordics/software-engineering-igje/completed",
      github: "https://github.com/routjig09",
      technologies: ["JavaScript", "React.js", "Responsive Design", "REST APIs"]
    }
  ];

  return (
    <main className="w-full min-h-screen bg-gray-50 dark:bg-gray-900">
      <Layout className="pt-16 pb-16">
        {/* Header */}
        <div className="text-center mb-20">
          <AnimatedText
            text="My Project Journey!"
            className="mb-8 lg:!text-7xl sm:!text-6xl xs:!text-4xl"
          />
          <motion.p
            className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            From hackathon wins to AI innovations - explore my technical journey through hands-on projects
          </motion.p>
        </div>

        {/* Featured Projects */}
        <div className="space-y-20 mb-20">
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* Regular Projects */}
        <div className="mb-12">
          <motion.h2
            className="text-4xl font-bold text-center text-gray-900 dark:text-gray-100 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Other Notable Projects
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularProjects.map((project, index) => (
              <RegularProject key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[
            { number: "6+", label: "Projects Completed" },
            { number: "80%", label: "Efficiency Improvement" },
            { number: "40%", label: "UI Enhancement" },
            { number: "1+", label: "Years Experience" }
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700"
            >
              <div className="text-3xl font-bold text-primary dark:text-primaryDark mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center py-16 px-8 bg-gradient-to-r from-primary/10 to-purple-500/10 dark:from-primaryDark/10 dark:to-cyan-400/10 rounded-3xl border border-primary/20 dark:border-primaryDark/20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Let's Work Together
          </h3>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Have a project in mind? I'd love to help bring your ideas to life.
          </p>
          <Link
            href="mailto:routjig09@gmail.com"
            className="inline-flex items-center space-x-2 bg-primary hover:bg-primary/90 dark:bg-primaryDark dark:hover:bg-primaryDark/90 text-white dark:text-gray-900 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <span>Get In Touch</span>
          </Link>
        </motion.div>
      </Layout>
    </main>
  );
};

export default Projects;
