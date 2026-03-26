"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaCertificate, FaExternalLinkAlt } from "react-icons/fa";

const educationDetails = [
  {
    title: "B.Tech Computer Science Engineering",
    score: "CGPA: 6.3",
    location: "Punjab, India",
    date: "Current",
  },
  {
    title: "Intermediate (12th Grade)",
    score: "70%",
    location: "India",
    date: "Completed",
  },
  {
    title: "Matriculation (10th Grade)",
    score: "70%",
    location: "India",
    date: "Completed",
  },
];

const certifications = [
  {
    title: "Full Stack Web Dev",
    issuer: "Cipher School",
    link: "https://www.linkedin.com/in/kunalsingh397/details/certifications/",
  },
  {
    title: "Social Network",
    issuer: "NPTEL",
    link: "https://www.linkedin.com/posts/kunalsingh397_privacyfirst-cybersecurity-socialnetworkdev-activity-7398986041648439297-Fx3r",
  },
  {
    title: "Computer Communication",
    issuer: "Coursera",
    link: "https://coursera.org/verify/YOUR_URL_HERE",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex justify-center flex-col items-center">
        {/* Education Section */}
        <div className="w-full max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <h2 className="text-3xl font-extrabold text-white mb-2 flex items-center">
              <FaGraduationCap className="text-cyan-400 mr-3" /> Education
            </h2>
            <div className="w-16 h-1 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
          </motion.div>

          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[2px] before:bg-gradient-to-b before:from-cyan-400/50 before:via-fuchsia-500/50 before:to-transparent">
            {educationDetails.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-cyan-400 bg-black shadow-[0_0_15px_rgba(6,182,212,0.4)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-110">
                  <span className="w-3 h-3 bg-cyan-400 rounded-full"></span>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/5 backdrop-blur-sm border border-white/10 p-5 rounded-2xl hover:border-cyan-400/50 transition-colors shadow-lg">
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">{edu.title}</h3>
                  <div className="text-fuchsia-500 font-mono text-sm mb-3 font-semibold">{edu.score}</div>
                  <div className="flex justify-between text-gray-400 text-sm">
                    <span className="flex items-center"><span className="text-cyan-400 mr-1">📍</span> {edu.location}</span>
                    <span className="flex items-center border border-white/10 rounded-full px-2 py-0.5 bg-black/30">{edu.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <h2 className="text-3xl font-extrabold text-white mb-2 flex items-center">
              <FaCertificate className="text-fuchsia-500 mr-3" /> Certifications
            </h2>
            <div className="w-16 h-1 bg-fuchsia-500 rounded-full shadow-[0_0_10px_rgba(217,70,239,0.8)]"></div>
          </motion.div>

          <div className="space-y-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                onClick={() => window.open(cert.link, "_blank")}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 rounded-2xl flex justify-between items-center group hover:border-fuchsia-500/50 hover:shadow-[0_0_20px_rgba(217,70,239,0.15)] transition-all cursor-pointer"
              >
                <div>
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-fuchsia-500 transition-colors">{cert.title}</h3>
                  <span className="text-gray-400 text-sm flex items-center">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 mr-2 inline-block"></span>
                    {cert.issuer}
                  </span>
                </div>
                {cert.link && cert.link !== "ADD_LINK" && (
                  <div className="w-10 h-10 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-cyan-400 group-hover:border-cyan-400/50 transition-all">
                    <FaExternalLinkAlt />
                  </div>
                )}
                {cert.link === "ADD_LINK" && (
                  <div className="px-3 py-1 rounded-full bg-black/50 text-gray-500 text-xs border border-gray-800">
                    Pending
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
