"use client";
import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaTimes } from "react-icons/fa";

const projects = [
  {
    title: "Time Tracker for Freelancer",
    description: "Tracks working hours across multiple projects with real-time tracking, reports, and an interactive dashboard.",
    tech: ["NodeJS", "HTML", "Tailwind CSS", "MongoDB"],
    github: "https://github.com/Kunalsingh397",
    demo: "https://www.linkedin.com/posts/kunalsingh397_fullstack-mern-react-activity-7408509521943457792-pJHj",
  },
  {
    title: "AI Disease Detection System",
    description: "Detects diseases from symptoms, provides chatbot suggestions & precautions, and conducts risk analysis & prevention tips.",
    tech: ["JavaScript", "HTML", "Tailwind CSS", "MongoDB"],
    github: "https://github.com/Kunalsingh397",
    demo: null,
  },
  {
    title: "AI Powered Plant Disease Identification",
    description: "Detects plant diseases using CNN, provides plant care tips, and features a backend with PHP + SQL.",
    tech: ["MongoDB", "JavaScript", "PHP", "Tailwind CSS"],
    github: "https://github.com/Kunalsingh397",
    demo: null,
  },
];

function ProjectCard({ project, index, onClick }: { project: any, index: number, onClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent opening modal if clicking on buttons/links inside the card
    const target = e.target as HTMLElement;
    if (target.closest("a") || target.closest("button")) return;
    
    onClick();
  };

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative rounded-2xl p-6 flex flex-col h-full bg-white/5 backdrop-blur-md border border-white/10 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-colors duration-500 cursor-pointer group"
    >
      <div style={{ transform: "translateZ(60px)", transformStyle: "preserve-3d" }} className="flex flex-col h-full pointer-events-none">
        <div className="flex justify-between items-start mb-6">
          <div className="w-12 h-12 rounded-xl bg-black/50 border border-white/10 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-cyan-500/10 group-hover:border-cyan-500/30 transition-all duration-300">
            <FaExternalLinkAlt className="text-cyan-400 text-xl" />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white mb-3 tracking-wide">{project.title}</h3>
        <p className="text-gray-400 mb-6 flex-grow leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-2 mt-auto mb-6">
          {project.tech.map((th: string, idx: number) => (
            <span key={idx} className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              {th}
            </span>
          ))}
        </div>

        <div className="flex gap-4 w-full pointer-events-auto">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(6,182,212,0.5)]">
              <FaExternalLinkAlt className="text-sm" />
              <span className="font-semibold text-sm tracking-wide">Live Demo</span>
            </a>
          )}
          {project.github && project.github !== "ADD_MY_LINK_HERE" && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1 flex justify-center items-center gap-2 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:bg-white hover:text-black hover:border-white transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]">
              <FaGithub className="text-lg" />
              <span className="font-semibold text-sm tracking-wide">GitHub</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  // Lock body scroll when modal is open
  if (typeof window !== "undefined") {
    if (selectedProject) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }

  return (
    <section id="projects" className="py-24 relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 relative z-10"
      >
        <h2 className="text-4xl font-extrabold text-white mb-4">
          <span className="text-fuchsia-500 text-2xl mr-2">&lt;</span>
          Featured Projects
          <span className="text-fuchsia-500 text-2xl ml-2">/&gt;</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-fuchsia-500 mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 perspective-1000 relative z-10">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} onClick={() => setSelectedProject(project)} />
        ))}
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-[#0f0f13] border border-white/10 p-8 rounded-2xl w-full max-w-2xl shadow-[0_0_50px_rgba(6,182,212,0.15)] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-colors"
                aria-label="Close Modal"
              >
                <FaTimes className="text-xl" />
              </button>
              
              <h2 className="text-3xl font-bold text-white mb-4 pr-10">{selectedProject.title}</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-fuchsia-500 rounded-full mb-6"></div>
              
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                {selectedProject.description}
                <br /><br />
                This project was built to solve practical challenges with modern web technologies, focusing on clean architecture, performance, and an intuitive user experience.
              </p>

              <h4 className="text-white font-semibold mb-4 text-xl flex items-center">
                <span className="text-cyan-400 mr-2">{"{"}</span>
                Technologies Used
                <span className="text-cyan-400 ml-2">{"}"}</span>
              </h4>
              <div className="flex flex-wrap gap-3 mb-10">
                {selectedProject.tech.map((th: string, idx: number) => (
                  <span key={idx} className="font-mono px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    {th}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                {selectedProject.demo && (
                  <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer" className="flex-1 flex justify-center items-center gap-2 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)]">
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
                {selectedProject.github && selectedProject.github !== "ADD_MY_LINK_HERE" && (
                  <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="flex-1 flex justify-center items-center gap-2 py-3 rounded-xl bg-white/5 border border-white/20 text-white font-semibold hover:bg-white/10 transition-all duration-300">
                    <FaGithub className="text-xl" /> View Source
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
