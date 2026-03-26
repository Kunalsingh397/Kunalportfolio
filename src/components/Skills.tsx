"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaTools, FaBrain, FaUsers } from "react-icons/fa";

const skillCategories = [
  {
    title: "Languages",
    icon: <FaCode className="text-cyan-400 group-hover:scale-110 transition-transform" />,
    skills: ["C++", "C", "Java", "JavaScript", "TypeScript"],
  },
  {
    title: "Frameworks",
    icon: <FaLaptopCode className="text-fuchsia-500 group-hover:scale-110 transition-transform" />,
    skills: ["HTML/CSS", "Tailwind CSS", "NodeJS", "ReactJS", "Next.JS"],
  },
  {
    title: "Tools/Platforms",
    icon: <FaTools className="text-cyan-400 group-hover:scale-110 transition-transform" />,
    skills: ["MySQL", "MongoDB", "Git/GitHub", "Docker", "Framer Motion"],
  },
  {
    title: "Technical Skills",
    icon: <FaBrain className="text-fuchsia-500 group-hover:scale-110 transition-transform" />,
    skills: ["Data Structures & Algorithms", "DBMS", "Computer Networks", "UI/UX Design"],
  },
  {
    title: "Soft Skills",
    icon: <FaUsers className="text-cyan-400 group-hover:scale-110 transition-transform" />,
    skills: ["Problem Solving", "Project Management", "Adaptability", "Team Collaboration"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-extrabold text-white mb-4">
          <span className="text-cyan-400 text-2xl mr-2 font-mono">&lt;</span>
          Skill Universe
          <span className="text-cyan-400 text-2xl ml-2 font-mono">/&gt;</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-fuchsia-500 mx-auto rounded-full shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center"
      >
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all duration-300 group"
          >
            <div className="text-3xl mb-4 p-4 rounded-xl bg-black/40 inline-flex items-center justify-center border border-white/5 group-hover:border-fuchsia-500/50 transition-colors shadow-inner">
              {category.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-4 tracking-wide group-hover:text-cyan-400 transition-colors">{category.title}</h3>
            <ul className="space-y-2">
              {category.skills.map((skill, idx) => (
                <li key={idx} className="text-gray-400 font-mono text-sm flex items-center group-hover:text-gray-300 transition-colors">
                  <span className="text-fuchsia-500 mr-2 text-xs">▹</span>
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
