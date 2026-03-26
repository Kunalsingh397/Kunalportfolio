"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaTrophy, FaStar, FaMedal } from "react-icons/fa";

const achievements = [
  {
    icon: <FaMedal className="text-4xl text-neon-blue" />,
    title: "Problem Solver",
    description: "Solved 50+ problems on LeetCode & GeeksForGeeks, proving strong problem-solving analytics and algorithmic understanding.",
  },
  {
    icon: <FaStar className="text-4xl text-neon-pink" />,
    title: "5⭐ HackerRank",
    description: "Achieved a 5-Star rating on HackerRank, demonstrating consistent performance in coding excellence and logic building.",
  },
  {
    icon: <FaTrophy className="text-4xl text-neon-purple" />,
    title: "DCC Badge Holder",
    description: "Successfully completed the LeetCode 50 Days Challenge, earning the exclusive Daily Coding Challenge (DCC) Badge.",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-extrabold text-white mb-4 flex items-center justify-center">
          <FaTrophy className="text-neon-pink mr-4" /> Achievements
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-pink mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {achievements.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="glass-panel p-8 rounded-2xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="w-20 h-20 rounded-full bg-gray-900 border border-gray-700 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
              {item.icon}
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 tracking-wide">{item.title}</h3>
            <p className="text-gray-400">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
