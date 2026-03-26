"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

export default function Hero() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = ["<Full Stack Developer />", "<MERN Developer />", "<UI/UX Innovator />"];

  useEffect(() => {
    let ticker = setInterval(() => {
      handleTyping();
    }, typingSpeed);
    return () => clearInterval(ticker);
  }, [text, isDeleting, loopNum, typingSpeed]);

  const handleTyping = () => {
    let i = loopNum % roles.length;
    let fullText = roles[i];

    let updatedText = isDeleting 
      ? fullText.substring(0, text.length - 1) 
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setTypingSpeed(prev => prev / 1.5);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setTypingSpeed(2000); // pause at the end
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setTypingSpeed(150); // reset typing speed
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background glow flares - Cyan and Purple theme */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500 rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-fuchsia-500 rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-cyan-400 font-mono mb-4 tracking-widest uppercase text-sm font-semibold">Welcome to my universe</p>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            Hi, I'm <br />
            <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent drop-shadow-lg">Kunal Singh</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-300 mb-8 font-mono h-10 flex items-center">
            <span className="text-cyan-400">{text}</span>
            <span className="animate-ping ml-1 w-3 h-8 bg-fuchsia-500 inline-block"></span>
          </h2>
          
          <p className="text-gray-400 max-w-lg mb-8 text-lg leading-relaxed">
            I build modern, responsive, and futuristic web applications. 
            Passionate about turning complex problems into elegant, scalable UI solutions with clean, production-ready code.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a href="#projects" className="group px-8 py-3 rounded-full bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] flex items-center">
              View Projects
              <motion.span className="ml-2 inline-block" group-hover={{ x: 5 }} transition={{ type: "spring" }}>&rarr;</motion.span>
            </a>
            <a href="/cv new k.pdf" download="Kunal_Singh_Resume.pdf" className="px-8 py-3 rounded-full border border-gray-600/50 bg-white/5 backdrop-blur-sm text-white font-semibold hover:border-cyan-400 hover:text-cyan-400 transition-all">
              Download Resume
            </a>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center space-x-6 mt-6"
          >
            {[
              { name: "GitHub", url: "https://github.com/Kunalsingh397", icon: <FaGithub className="text-3xl relative z-10" />, color: "cyan" },
              { name: "LinkedIn", url: "https://www.linkedin.com/in/kunalsingh397/", icon: <FaLinkedin className="text-3xl relative z-10" />, color: "cyan" },
              { name: "LeetCode", url: "https://leetcode.com/u/KunalSingh397/", icon: <SiLeetcode className="text-3xl relative z-10" />, color: "fuchsia" },
              { name: "Email", url: "mailto:kunalsingh0175@gmail.com", icon: <FaEnvelope className="text-3xl relative z-10" />, color: "cyan" }
            ].map((link) => {
              const isCyan = link.color === "cyan";
              const hoverGlow = isCyan ? "hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] hover:border-cyan-400" : "hover:shadow-[0_0_25px_rgba(217,70,239,0.6)] hover:border-fuchsia-500";
              const iconColor = isCyan ? "group-hover:text-cyan-400" : "group-hover:text-fuchsia-500";
              const bgColor = isCyan ? "bg-cyan-400/20" : "bg-fuchsia-500/20";
              const tooltipBorder = isCyan ? "border-cyan-400/40 shadow-[0_5px_15px_rgba(6,182,212,0.3)]" : "border-fuchsia-500/40 shadow-[0_5px_15px_rgba(217,70,239,0.3)]";

              return (
                <div key={link.name} className="relative group flex items-center justify-center">
                  <motion.a 
                    whileHover={{ scale: 1.15, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    aria-label={`${link.name} Profile`}
                    className={`relative w-14 h-14 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-400 backdrop-blur-md transition-all duration-300 ${hoverGlow} ${iconColor} overflow-hidden`}
                  >
                    {/* Glowing Circular Background on Hover */}
                    <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 ${bgColor} transition-opacity duration-300`}></div>
                    
                    {link.icon}
                  </motion.a>

                  {/* Glassmorphism Tooltip */}
                  <div className={`absolute -top-14 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-xl border ${tooltipBorder} text-white text-xs font-semibold py-1.5 px-3 rounded-xl opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 pointer-events-none whitespace-nowrap transform group-hover:-translate-y-2 z-20`}>
                    {link.name}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Right Content - Profile Image container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center md:justify-end"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96 md:mr-10 animate-[float_6s_ease-in-out_infinite] flex items-center justify-center">
            {/* Smooth glowing rings */}
            <div className="absolute inset-0 rounded-full border border-cyan-500/30 border-dashed animate-[spin_15s_linear_infinite] opacity-60"></div>
            <div className="absolute inset-4 rounded-full border border-fuchsia-500/30 border-solid animate-[spin_20s_linear_infinite_reverse] opacity-60"></div>
            
            {/* Image Container with Glassmorphism */}
            <div className="absolute inset-8 rounded-full overflow-hidden bg-black/40 backdrop-blur-md shadow-[0_0_40px_rgba(6,182,212,0.3)] border border-white/10 z-10 transition-transform duration-500 hover:scale-105">
                <img 
                  src="https://github.com/Kunalsingh397.png" 
                  alt="Kunal Singh" 
                  className="w-full h-full object-cover object-top" 
                />
            </div>
          </div>
        </motion.div>
      </div>
      

    </section>
  );
}
