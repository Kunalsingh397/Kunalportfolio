"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaCertificate } from "react-icons/fa";
import { SiCoursera } from "react-icons/si";

const certificatesData = [
  {
    title: "Full Stack Web Dev",
    issuer: "Cipher School",
    link: "https://www.linkedin.com/in/kunalsingh397/details/certifications/",
    icon: <FaCertificate className="text-4xl text-cyan-400" />
  },
  {
    title: "Social Network",
    issuer: "NPTEL",
    link: "https://www.linkedin.com/posts/kunalsingh397_privacyfirst-cybersecurity-socialnetworkdev-activity-7398986041648439297-Fx3r",
    icon: <span className="text-fuchsia-500 font-bold text-2xl">NPTEL</span>
  },
  {
    title: "Computer Communication",
    issuer: "Coursera",
    link: "https://coursera.org/verify/YOUR_URL_HERE",
    icon: <SiCoursera className="text-4xl text-[#0056D2]" />
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-24 relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-fuchsia-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 relative z-10"
      >
        <h2 className="text-4xl font-extrabold text-white mb-4 flex items-center justify-center">
          <span className="text-cyan-400 text-2xl mr-3 font-mono drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]">&lt;</span>
          Certificates
          <span className="text-cyan-400 text-2xl ml-3 font-mono drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]">/&gt;</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-fuchsia-500 to-cyan-400 mx-auto rounded-full shadow-[0_0_15px_rgba(217,70,239,0.6)]"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {certificatesData.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.5, delay: index * 0.1, type: "spring", stiffness: 300, damping: 20 }}
            className="group relative bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl flex flex-col items-center text-center hover:border-fuchsia-500/50 hover:bg-fuchsia-500/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:shadow-[0_0_40px_rgba(217,70,239,0.2)] transition-all duration-300 overflow-hidden"
          >
            {/* Inner Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-fuchsia-500/5 group-hover:to-fuchsia-500/20 transition-all duration-500"></div>

            <div className="w-20 h-20 rounded-full bg-black/50 border border-white/10 flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 group-hover:border-fuchsia-500/50 transition-all duration-300 relative z-10">
              {cert.icon}
            </div>

            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-fuchsia-400 transition-colors relative z-10">{cert.title}</h3>
            <p className="text-gray-400 mb-8 font-medium tracking-wide relative z-10">{cert.issuer}</p>

            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-fuchsia-500 hover:text-black hover:border-fuchsia-500 font-semibold transition-all duration-300 shadow-md hover:shadow-[0_0_20px_rgba(217,70,239,0.5)] relative z-10"
            >
              <FaExternalLinkAlt /> View Credential
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
