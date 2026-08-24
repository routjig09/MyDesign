"use client";
import AnimatedText from "../../components/AnimatedText";
import Layout from "../../components/Layout";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import { motion } from "framer-motion";
import Skills from "../../components/Skills";
import Experience from "../../components/Experience";
import Education from "../../components/Education";
import Link from "next/link";

const AnimatedNumbers = ({ value }) => {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 3000 });
  const isInView = useInView(ref, { once: true });
  
  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current && latest.toFixed(0) <= value) {
        ref.current.textContent = latest.toFixed(0);
      }
    });
  }, [springValue, value]);

  return <span ref={ref}></span>;
};

const FloatingCard = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    whileHover={{ y: -2, transition: { duration: 0.2 } }}
    className="relative group"
  >
    {children}
  </motion.div>
);

const About = () => {
  const [activeTab, setActiveTab] = useState('journey');
  
  const stats = [
    { number: 10, label: "Projects", icon: "🚀" },
    { number: 2, label: "Years", icon: "⏱️" },
    { number: 15, label: "Skills", icon: "🛠️" },
    { number: 100, label: "Clients", icon: "👥" }
  ];

  const journey = [
    {
      year: "2024",
      title: "Full-Stack Developer",
      description: "Building scalable web applications with modern technologies",
      achievements: ["React.js", "Node.js", "AI/ML Projects"]
    },
    {
      year: "2023", 
      title: "Hackathon Winner",
      description: "Won PRASUNETHON with Finance Tracker application",
      achievements: ["Team Leadership", "Full-Stack Development", "UI/UX Design"]
    },
    {
      year: "2021",
      title: "Started Journey",
      description: "Beginning Computer Science studies and web development",
      achievements: ["HTML/CSS", "JavaScript", "Problem Solving"]
    }
  ];

  const values = [
    {
      icon: "💡",
      title: "Innovation",
      description: "Always seeking creative solutions and staying updated with latest technologies"
    },
    {
      icon: "🎯", 
      title: "Quality",
      description: "Commitment to delivering high-quality, well-tested, and maintainable code"
    },
    {
      icon: "🤝",
      title: "Collaboration", 
      description: "Believing in the power of teamwork and effective communication"
    },
    {
      icon: "📚",
      title: "Growth",
      description: "Continuous learning and adapting to new challenges and technologies"
    }
  ];

  return (
    <main className="w-full min-h-screen bg-gray-50 dark:bg-gray-900">
      <Layout className="pt-16 pb-16">
        
        {/* Hero Section - Fixed gradients */}
        <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-gray-800 p-8 lg:p-12 mb-20 border border-gray-200 dark:border-gray-700 shadow-xl">
          {/* Subtle background pattern */}
          <div className="absolute inset-0 opacity-5 dark:opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(182,62,150,0.3),transparent_50%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(88,230,217,0.2),transparent_50%)]"></div>
          </div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Image Section */}
            <FloatingCard>
              <div className="relative group">
                <div className="absolute -inset-2 bg-primary/10 dark:bg-primaryDark/10 rounded-3xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>
                <div className="relative bg-gray-50 dark:bg-gray-700 p-6 rounded-3xl border border-gray-200 dark:border-gray-600">
                  <Image
                    src="/Pixar.png"
                    alt="Jingyasa Rout"
                    width={400}
                    height={400}
                    className="w-full h-auto rounded-2xl object-cover"
                    priority
                  />
                  <div className="absolute -bottom-2 -right-2 bg-primary dark:bg-primaryDark text-white dark:text-gray-900 rounded-full p-2 shadow-lg">
                    <span className="text-lg">👨‍💻</span>
                  </div>
                </div>
              </div>
            </FloatingCard>

            {/* Text Section */}
            <FloatingCard delay={0.2}>
              <div className="space-y-6">
                <div>
                  <motion.h1 
                    className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                  >
                    Hi, I'm <span className="text-primary dark:text-primaryDark">Jingyasha!</span>
                  </motion.h1>
                  <motion.p 
                    className="text-xl text-gray-600 dark:text-gray-300 font-medium mb-6"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    viewport={{ once: true }}
                  >
                    Java Full-Stack Developer & Software Engineer
                  </motion.p>
                </div>

                <motion.p 
                  className="text-base text-gray-700 dark:text-gray-300 leading-relaxed"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  I’m a Full-Stack Developer, Java Developer, Software Engineer, and UI/UX Designer passionate about building modern, scalable, and user-focused applications. My journey spans Java, Spring Boot, React.js, Next.js, JavaScript, SQL, and REST APIs, combining strong backend development with responsive frontend design.

I enjoy solving real-world problems, designing intuitive user experiences, and turning ideas into reliable software. I’m continuously improving my skills in DSA, System Design, AI/ML, and modern web technologies while building meaningful projects and growing as a software engineer.


                  
                </motion.p>

                <motion.div 
                  className="flex flex-wrap gap-4 pt-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <Link
                    href="mailto:routjig09@gmail.com"
                    className="group bg-primary hover:bg-primary/90 dark:bg-primaryDark dark:hover:bg-primaryDark/90 text-white dark:text-gray-900 px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
                  >
                    Let's Connect 
                    <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300 inline-block">→</span>
                  </Link>
                  {/* <Link
                    href="/jingyasa_resume.pdf"
                    target="_blank"
                    className="border-2 border-gray-300 dark:border-gray-600 hover:border-primary dark:hover:border-primaryDark text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primaryDark px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                  >
                    Download Resume
                  </Link> */}

                  <a
  href="/jingyasha_resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  download="jingyasha_resume.pdf"
  className="inline-flex items-center justify-center px-6 py-3 rounded-xl border-2 border-gray-600 bg-gray-800/50 text-white font-semibold hover:border-primary hover:bg-primary/10 transition-all duration-300"
>
  <span>Download Resume</span>
</a>


 
                </motion.div>
              </div>
            </FloatingCard>
          </div>
        </div>

        {/* Stats Section - Fixed colors */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <FloatingCard key={stat.label} delay={index * 0.1}>
              <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-primary/50 dark:hover:border-primaryDark/50">
                <div className="absolute top-0 right-0 text-4xl opacity-10 dark:opacity-20">
                  {stat.icon}
                </div>
                <div className="relative z-10">
                  <div className="text-3xl font-bold mb-2 text-primary dark:text-primaryDark">
                    <AnimatedNumbers value={stat.number} />+
                  </div>
                  <div className="text-gray-600 dark:text-gray-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              </div>
            </FloatingCard>
          ))}
        </div>

        {/* Tab Navigation - Better dark mode */}
        <div className="flex justify-center mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-2 shadow-lg border border-gray-200 dark:border-gray-700">
            {['journey', 'values', 'skills'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 capitalize ${
                  activeTab === tab
                    ? 'bg-primary text-white dark:bg-primaryDark dark:text-gray-900 shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="mb-20">
          {activeTab === 'journey' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                My Journey
              </h2>
              <div className="grid lg:grid-cols-3 gap-8">
                {journey.map((item, index) => (
                  <FloatingCard key={item.year} delay={index * 0.1}>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:border-primary/30 dark:hover:border-primaryDark/30 transition-all duration-300 h-full">
                      <div className="text-primary dark:text-primaryDark text-xl font-bold mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                        {item.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.achievements.map((achievement) => (
                          <span
                            key={achievement}
                            className="bg-primary/10 dark:bg-primaryDark/10 text-primary dark:text-primaryDark px-2 py-1 rounded-md text-xs font-medium border border-primary/20 dark:border-primaryDark/20"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>
                    </div>
                  </FloatingCard>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'values' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
                My Values
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {values.map((value, index) => (
                  <FloatingCard key={value.title} delay={index * 0.1}>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:border-primary/30 dark:hover:border-primaryDark/30 transition-all duration-300 text-center h-full">
                      <div className="text-3xl mb-4">{value.icon}</div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                        {value.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {value.description}
                      </p>
                    </div>
                  </FloatingCard>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'skills' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Skills />
            </motion.div>
          )}
        </div>

        {/* Experience & Education */}
        <div className="space-y-20">
          <FloatingCard>
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <Experience />
            </div>
          </FloatingCard>
          
          <FloatingCard delay={0.2}>
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <Education />
            </div>
          </FloatingCard>
        </div>

        {/* Call to Action - Subtle design */}
        <FloatingCard delay={0.4}>
          <div className="text-center py-16 px-8 bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-lg mt-20">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Work Together?
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              I'm always excited to take on new challenges and collaborate on innovative projects. 
              Let's create something amazing together!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="mailto:routjig09@gmail.com"
                className="bg-primary hover:bg-primary/90 dark:bg-primaryDark dark:hover:bg-primaryDark/90 text-white dark:text-gray-900 px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Start a Project
              </Link>
              <Link
                href="/projects"
                className="border-2 border-gray-300 dark:border-gray-600 hover:border-primary dark:hover:border-primaryDark text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primaryDark px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
              >
                View My Work
              </Link>
            </div>
          </div>
        </FloatingCard>
      </Layout>
    </main>
  );
};

export default About;
