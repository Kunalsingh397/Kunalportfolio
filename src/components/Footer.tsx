"use client";
import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-black/50 backdrop-blur-lg py-10 relative z-10 w-full mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0">
          <a href="#home" className="text-2xl font-bold text-gradient tracking-wider font-mono">
            <span className="text-white">&lt;</span>Kunal<span className="text-white">/&gt;</span>
          </a>
          <p className="text-gray-500 text-sm mt-2">B.Tech CSE Student & Full Stack Developer</p>
        </div>

        <div className="flex space-x-6 text-xl text-gray-400 mb-6 md:mb-0">
          <a href="https://github.com/Kunalsingh397" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/kunalsingh397/" target="_blank" rel="noreferrer" className="hover:text-[#0a66c2] transition-colors">
            <FaLinkedin />
          </a>
          <a href="mailto:kunalsingh0175@gmail.com" className="hover:text-neon-pink transition-colors">
            <FaEnvelope />
          </a>
        </div>

        <div className="text-gray-500 flex items-center text-sm font-mono">
          Made with <FaHeart className="text-neon-pink mx-2 animate-pulse" /> by Kunal Singh
        </div>
      </div>
    </footer>
  );
}
