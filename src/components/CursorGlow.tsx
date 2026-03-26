"use client";
import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const [clicks, setClicks] = useState<{ id: number; x: number; y: number }[]>([]);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Spring config for the core cursor (fast follower)
  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Spring config for the ambient trailing aura (slow follower)
  const auraSpringConfig = { damping: 40, stiffness: 100, mass: 0.8 };
  const auraXSpring = useSpring(cursorX, auraSpringConfig);
  const auraYSpring = useSpring(cursorY, auraSpringConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Only show click burst when clicking on interactive elements
      if (!target.closest('a, button, [role="button"], .group, .clickable')) return;

      const newClick = { id: Date.now(), x: e.clientX, y: e.clientY };
      setClicks((prev) => [...prev, newClick]);
      // Remove the ripple array item after animation completes
      setTimeout(() => setClicks((prev) => prev.filter((click) => click.id !== newClick.id)), 1000);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("click", handleClick);
    };
  }, [cursorX, cursorY]);

  // Hide cursor on touch devices to prevent stuck glow
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouchDevice(true);
    }
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      {/* 1. Core Cursor Glow (Cyan) */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 bg-cyan-400 rounded-full pointer-events-none z-[100] blur-[8px] opacity-70 mix-blend-screen"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
      
      {/* 2. Trailing Ambient Aura (Purple) */}
      <motion.div
        className="fixed top-0 left-0 w-64 h-64 bg-fuchsia-500 rounded-full pointer-events-none z-[90] blur-[80px] opacity-20 mix-blend-screen"
        style={{
          x: auraXSpring,
          y: auraYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* 3. Click Burst / Ripple Animation */}
      {clicks.map((click) => (
        <motion.div
          key={click.id}
          className="fixed top-0 left-0 pointer-events-none z-[110] rounded-full border-2 border-cyan-400 mix-blend-screen"
          initial={{ 
            opacity: 1, 
            scale: 0, 
            x: click.x, 
            y: click.y,
            translateX: "-50%",
            translateY: "-50%",
          }}
          animate={{ 
            opacity: 0, 
            scale: 3,
            borderWidth: "12px",
            borderColor: "rgba(139, 92, 246, 0.4)", // fades into purple
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ width: "50px", height: "50px" }}
        />
      ))}
    </>
  );
}
