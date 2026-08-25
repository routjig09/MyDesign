"use client";
import AnimatedText from "../../components/AnimatedText";
import Layout from "../../components/Layout";
import StayUpdated from "../../components/StayUpdated";
import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue } from "framer-motion";

const FramerImage = motion(Image);

const MovingImg = ({ title, img, link }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const imgRef = useRef(null);

  function handleMouse(event) {
    if (imgRef.current) {
      imgRef.current.style.display = "inline-block";
      x.set(event.pageX);
      y.set(-10);
    }
  }

  function handleMouseLeave() {
    if (imgRef.current) {
      imgRef.current.style.display = "none";
      x.set(0);
      y.set(0);
    }
  }

  return (
    <Link
      href={link}
      target="_blank"
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      className="group"
    >
      <h2 className="capitalize text-xl font-semibold hover:underline group-hover:text-primary dark:group-hover:text-primaryDark transition-colors duration-300 text-gray-900 dark:text-white">
        {title}
      </h2>
      <FramerImage
        style={{ x: x, y: y }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, transition: { duration: 0.2 } }}
        ref={imgRef}
        src={img}
        alt={title}
        width={384}
        height={216}
        className="z-10 w-96 h-54 hidden absolute rounded-lg shadow-2xl md:!hidden"
      />
    </Link>
  );
};

const ArticleCard = ({ img, title, date, link, summary }) => {
  return (
    <motion.li
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }}
      viewport={{ once: true }}
      className="group relative w-full rounded-2xl overflow-hidden bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-700 hover:border-primary/30 dark:hover:border-primaryDark/30"
    >
      <div className="flex items-center justify-between p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-300">
        <div className="flex-1">
          <MovingImg title={title} img={img} link={link} />
          {summary && (
            <p className="text-gray-600 dark:text-gray-300 text-sm mt-2 line-clamp-2">
              {summary}
            </p>
          )}
        </div>
        <div className="flex flex-col items-end space-y-2 ml-4">
          <span className="text-primary font-semibold dark:text-primaryDark text-sm bg-primary/10 dark:bg-primaryDark/10 px-3 py-1 rounded-full border border-primary/20 dark:border-primaryDark/20">
            {date}
          </span>
          <Link
            href={link}
            target="_blank"
            className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primaryDark transition-colors duration-300 text-sm font-medium"
          >
            Read More →
          </Link>
        </div>
      </div>
    </motion.li>
  );
};

const FeaturedArticle = ({ img, title, time, summary, link, category = "Web Development" }) => {
  return (
    <motion.li
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="group relative col-span-1 w-full rounded-3xl overflow-hidden bg-white dark:bg-gray-800 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-700"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 dark:from-primaryDark/5 dark:to-cyan-400/5" />
      
      {/* Featured Badge */}
      <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-primary to-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
        Featured
      </div>

      {/* Article Image */}
      <div className="relative overflow-hidden h-64">
        <Link href={link} target="_blank">
          <FramerImage
            src={img}
            alt={title}
            width={600}
            height={400}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </Link>
      </div>

      {/* Article Content */}
      <div className="relative p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-primary dark:text-primaryDark text-sm font-semibold uppercase tracking-wide">
            {category}
          </span>
          <span className="text-gray-500 dark:text-gray-400 text-sm">
            {time}
          </span>
        </div>
        
        <Link href={link} target="_blank">
          <h2 className="text-2xl font-bold mb-3 group-hover:text-primary dark:group-hover:text-primaryDark transition-colors duration-300 line-clamp-2 lg:text-xl md:text-lg text-gray-900 dark:text-white">
            {title}
          </h2>
        </Link>
        
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3 leading-relaxed">
          {summary}
        </p>

        <div className="flex items-center justify-between">
          <Link
            href={link}
            target="_blank"
            className="inline-flex items-center space-x-2 text-primary dark:text-primaryDark font-semibold hover:underline group/link"
          >
            <span>Read Article</span>
            <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          
          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300">
            <svg className="w-5 h-5 text-gray-400 hover:text-primary dark:hover:text-primaryDark transition-colors duration-300" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </motion.li>
  );
};

const Articles = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  const categories = ["all", "react", "javascript", "web development", "ui/ux"];
  
  const featuredArticles = [
    {
      img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      title: "Build A Custom Pagination Component In ReactJS From Scratch",
      time: "9 min read",
      summary: "Learn how to build a custom pagination component in ReactJS from scratch. Follow this step-by-step guide to integrate Pagination component in your ReactJS project with advanced features like dynamic page numbers and custom styling.",
      link: "https://devdreaming.com/blogs/create-pagination-component-reactjs",
      category: "React"
    },
    {
      img: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      title: "Creating Stunning Loading Screens In React",
      time: "10 min read",
      summary: "Learn how to create stunning loading screens in React with step-by-step guide. Improve the user experience by adding custom loaders, skeleton screens, and smooth transitions to your React applications.",
      link: "https://devdreaming.com/blogs/create-3-different-types-of-loading-screens-in-react",
      category: "UI/UX"
    }
  ];

  const articles = [
    {
      title: "Form Validation In ReactJS: Build A Reusable Custom Hook For Inputs And Error Handling",
      img: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      date: "March 22, 2023",
      link: "https://devdreaming.com/blogs/react-form-validation-custom-hook",
      summary: "Master form validation in React by building reusable custom hooks that handle complex input validation and error states efficiently."
    },
    {
      title: "Silky Smooth Scrolling In ReactJS: A Step-By-Step Guide For React Developers",
      img: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      date: "March 15, 2023",
      link: "https://medium.com/@davidarmah2022/silky-smooth-scrolling-in-reactjs-a-step-by-step-guide-for-react-developers-7dcce944cc89",
      summary: "Implement butter-smooth scrolling animations in your React applications using modern techniques and performance optimizations."
    },
    {
      title: "Creating An Efficient Modal Component In React Using Hooks And Portals",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      date: "March 8, 2023",
      link: "https://medium.com/@davidarmah2022/creating-an-efficient-modal-component-in-react-using-hooks-and-portals-f16b9ab44bf7",
      summary: "Build flexible and accessible modal components using React Portals and modern hooks for better user experience."
    },
    {
      title: "Build A Fabulous Todo List App With React, Redux And Framer-Motion",
      img: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      date: "March 1, 2023",
      link: "https://medium.com/@davidarmah2022/building-a-fabulous-todo-list-app-with-react-redux-and-framer-motion-a82c900dfc27",
      summary: "Create an interactive todo application combining React's power with Redux state management and Framer Motion animations."
    },
    {
      title: "Redux Simplified: A Beginner's Guide For Web Developers",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      date: "February 22, 2023",
      link: "https://medium.com/@davidarmah2022/redux-simplified-a-beginners-guide-for-web-developers-e31607e3d4ba",
      summary: "Understand Redux fundamentals with practical examples and learn when and how to implement it in your React projects."
    },
    {
      title: "What Is Higher Order Component (HOC) In React?",
      img: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      date: "February 15, 2023",
      link: "https://www.geeksforgeeks.org/reactjs/react-js-higher-order-components/",
      summary: "Deep dive into Higher Order Components, learn their patterns, use cases, and how to create reusable logic in React."
    },
    {
      title: "JavaScript ES6+ Features Every Developer Should Know",
      img: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      date: "February 8, 2023",
      link: "https://medium.com/@HoverHacks/15-javascript-es6-features-explained-a409e98e990b",
      summary: "Explore modern JavaScript features including arrow functions, destructuring, async/await, and more advanced concepts."
    },
    {
      title: "CSS Grid vs Flexbox: When To Use Which Layout Method",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      date: "February 1, 2023",
      link: "https://webdesign.tutsplus.com/flexbox-vs-css-grid-which-should-you-use--cms-30184a",
      summary: "Learn the differences between CSS Grid and Flexbox, and discover when to use each layout method for optimal results."
    }
  ];

  return (
    <main className="w-full min-h-screen bg-gray-50 dark:bg-gray-900">
      <Layout className="pt-16 pb-16">
        {/* Header */}
        <div className="text-center mb-16">
          <AnimatedText
            text="Words Can Change The World!"
            className="mb-8 lg:!text-7xl sm:!text-6xl xs:!text-4xl"
          />
          <motion.p
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Dive into my thoughts on web development, design, and the ever-evolving world of technology
          </motion.p>
        </div>


        {/* Featured Articles */}
        <div className="mb-20">
          <motion.h2
            className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Featured Articles
          </motion.h2>
          
          <ul className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredArticles.map((article, index) => (
              <FeaturedArticle key={article.title} {...article} />
            ))}
          </ul>
        </div>

        {/* All Articles */}
        <div>
          <motion.h2
            className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Latest Articles
          </motion.h2>
          
          <ul className="space-y-6">
            {articles.map((article, index) => (
              <ArticleCard key={article.title} {...article} />
            ))}
          </ul>
        </div>

        {/* Newsletter Signup */}
        {/* <motion.div
          className="mt-20 text-center py-16 px-8 bg-gradient-to-r from-primary/10 to-purple-500/10 dark:from-primaryDark/10 dark:to-cyan-400/10 rounded-3xl border border-primary/20 dark:border-primaryDark/20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Stay Updated
          </h3>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Get the latest articles and insights delivered straight to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primaryDark"
            />
            <button className="bg-primary hover:bg-primary/90 dark:bg-primaryDark dark:hover:bg-primaryDark/90 text-white dark:text-gray-900 px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105">
              Subscribe
            </button>
          </div>
        </motion.div> */}
        <StayUpdated />
      </Layout>
    </main>
  );
};

export default Articles;
