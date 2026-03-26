"use client";
import React from "react";
import { motion } from "framer-motion";

export default function About() {
  const infoCards = [
    { label: "Role", value: "Full Stack Developer", icon: "💻" },
    { label: "Email", value: "kunalsingh0175@gmail.com", icon: "✉️", link: "mailto:kunalsingh0175@gmail.com" },
    { label: "Phone", value: "+91 9669442389", icon: "📱" },
    { label: "Location", value: "Punjab, India", icon: "📍" },
  ];

  return (
    <section id="about" className="py-24 relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center justify-center min-h-[80vh]">
      {/* Background soft glow radiating from behind */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-gradient-to-tr from-cyan-500/10 via-fuchsia-500/10 to-transparent rounded-full blur-[150px] pointer-events-none"></div>

      <div className="w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold text-white mb-4 flex items-center justify-center">
            <span className="text-fuchsia-500 text-2xl mr-3 font-mono drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]">&lt;</span>
            About Me
            <span className="text-fuchsia-500 text-2xl ml-3 font-mono drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]">/&gt;</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-fuchsia-500 mx-auto rounded-full shadow-[0_0_15px_rgba(6,182,212,0.6)]"></div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -5, scale: 1.01 }}
          transition={{ 
            duration: 0.8, 
            type: "spring", stiffness: 300, damping: 20 
          }}
          className="bg-black/40 backdrop-blur-2xl border border-white/10 shadow-[0_0_40px_rgba(6,182,212,0.15)] hover:shadow-[0_0_60px_rgba(217,70,239,0.2)] hover:border-cyan-400/40 transition-all duration-500 rounded-3xl p-8 md:p-12 relative overflow-hidden group"
        >
          {/* Inner Accent Glows */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-fuchsia-500 rounded-full mix-blend-screen filter blur-[120px] opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity duration-700"></div>
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-[120px] opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity duration-700"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 text-gray-300 relative z-10 items-center">
            {/* Left Paragraph Side */}
            <div className="space-y-6 text-lg leading-relaxed">
              <p>
                Hi there! I'm <strong className="text-white font-bold bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent text-xl tracking-wide">Kunal Singh</strong>, a passionate B.Tech Computer Science Engineering student based in Punjab, India. 
                My journey in the tech universe involves building <span className="text-cyan-300 font-medium drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">scalable, modern web applications</span> and exploring the massive depths of Software Engineering.
              </p>
              <p>
                I specialize in bridging the gap between <span className="text-fuchsia-400 font-medium drop-shadow-[0_0_8px_rgba(217,70,239,0.5)]">elegant UI designs</span> and <span className="text-cyan-300 font-medium drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">robust backend architectures</span>. 
                I am continuously eager to learn new cutting-edge frameworks, optimize performance, and adapt to the ever-evolving software landscape to deliver premium user experiences.
              </p>
            </div>
            
            {/* Right Side Interactive Mini Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {infoCards.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-300 flex flex-col justify-center shadow-lg relative overflow-hidden group/card"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-fuchsia-500/0 group-hover/card:from-cyan-500/10 group-hover/card:to-fuchsia-500/10 transition-all duration-500"></div>
                  <p className="text-cyan-400 font-mono text-xs uppercase tracking-widest mb-2 flex items-center relative z-10">
                    <span className="mr-2 text-base">{item.icon}</span> 
                    {item.label}
                  </p>
                  {item.link ? (
                    <a href={item.link} className="text-white font-semibold text-[15px] group-hover/card:text-fuchsia-400 transition-colors break-all relative z-10">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white font-semibold text-[15px] relative z-10 tracking-wide">{item.value}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
