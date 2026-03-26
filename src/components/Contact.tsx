"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPaperPlane, FaUser, FaEnvelope, FaCommentDots } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 relative px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 relative z-10"
      >
        <h2 className="text-4xl font-extrabold text-white mb-4 flex items-center justify-center">
          <span className="text-cyan-400 text-2xl mr-2 font-mono">&lt;</span>
          Contact Me
          <span className="text-cyan-400 text-2xl ml-2 font-mono">/&gt;</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-fuchsia-500 mx-auto rounded-full shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
        <p className="text-gray-400 mt-6 max-w-md mx-auto">Feel free to reach out for collaborations or just a friendly hello. Let's build something amazing together.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-3xl relative overflow-hidden shadow-2xl"
      >
        {/* Glow behind form */}
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-cyan-500/20 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-fuchsia-500/20 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none"></div>
        
        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 relative group">
              <label className="text-gray-400 text-xs font-mono mb-2 uppercase tracking-widest block group-hover:text-cyan-400 transition-colors">Name</label>
              <div className="relative overflow-hidden rounded-xl">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-cyan-400 transition-colors z-10" />
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-cyan-400 transition-colors placeholder-gray-600 focus:bg-black/60"
                  placeholder="John Doe"
                />
              </div>
            </div>
            <div className="flex-1 relative group">
              <label className="text-gray-400 text-xs font-mono mb-2 uppercase tracking-widest block group-hover:text-fuchsia-500 transition-colors">Email</label>
              <div className="relative overflow-hidden rounded-xl">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-fuchsia-500 transition-colors z-10" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-fuchsia-500 transition-colors placeholder-gray-600 focus:bg-black/60"
                  placeholder="john@example.com"
                />
              </div>
            </div>
          </div>
          <div className="relative group">
            <label className="text-gray-400 text-xs font-mono mb-2 uppercase tracking-widest block group-hover:text-cyan-400 transition-colors">Message</label>
            <div className="relative overflow-hidden rounded-xl">
              <FaCommentDots className="absolute left-4 top-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors z-10" />
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-cyan-400 transition-colors placeholder-gray-600 resize-none focus:bg-black/60"
                placeholder="Let's build something amazing..."
              ></textarea>
            </div>
          </div>
          
          <button
            type="submit"
            className="w-full py-4 rounded-xl font-bold tracking-wider text-black bg-gradient-to-r from-cyan-400 via-cyan-500 to-fuchsia-500 hover:opacity-90 overflow-hidden transition-all flex items-center justify-center space-x-2 relative group"
          >
            <span className="relative z-10">{submitted ? "Message Sent!" : "Send Message"}</span>
            {!submitted && <FaPaperPlane className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
        </form>
      </motion.div>
    </section>
  );
}
