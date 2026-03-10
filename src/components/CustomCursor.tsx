"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isHeader, setIsHeader] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Outer ring - springy and trailing
  const ringConfig = { damping: 20, stiffness: 300, mass: 0.5 };
  const ringX = useSpring(cursorX, ringConfig);
  const ringY = useSpring(cursorY, ringConfig);

  // Inner dot - snappy and responsive
  const dotConfig = { damping: 30, stiffness: 800 };
  const dotX = useSpring(cursorX, dotConfig);
  const dotY = useSpring(cursorY, dotConfig);

  useEffect(() => {
    const isTouchDevice = "ontouchstart" in window;
    if (isTouchDevice) return;

    // Hide default cursor
    const style = document.createElement("style");
    style.textContent = "*, *::before, *::after { cursor: none !important; }";
    document.head.appendChild(style);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);

      // Check if over header
      const header = document.querySelector("header");
      if (header) {
        const rect = header.getBoundingClientRect();
        setIsHeader(
          e.clientY >= rect.top &&
            e.clientY <= rect.bottom &&
            e.clientX >= rect.left &&
            e.clientX <= rect.right
        );
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = () => setIsHovering(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleMouseOut);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      style.remove();
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Outer ring - trails behind with spring physics */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] hidden md:block"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isClicking ? 28 : isHovering ? 56 : isHeader ? 44 : 36,
          height: isClicking ? 28 : isHovering ? 56 : isHeader ? 44 : 36,
          opacity: isVisible ? 1 : 0,
          borderWidth: isHeader ? "1.5px" : "1px",
        }}
        transition={{
          width: { type: "spring", damping: 20, stiffness: 400 },
          height: { type: "spring", damping: 20, stiffness: 400 },
          opacity: { duration: 0.15 },
        }}
      >
        {/* Ring border */}
        <div
          className="absolute inset-0 rounded-full transition-all duration-300"
          style={{
            border: isHeader
              ? "1.5px solid rgba(255, 255, 255, 0.7)"
              : "1px solid rgba(255, 255, 255, 0.35)",
            background: isHeader
              ? "rgba(255, 255, 255, 0.08)"
              : isHovering
              ? "rgba(255, 255, 255, 0.04)"
              : "transparent",
            mixBlendMode: isHeader ? "difference" : "normal",
          }}
        />

        {/* Glow effect on header */}
        {isHeader && (
          <div
            className="absolute inset-[-4px] rounded-full animate-pulse"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)",
            }}
          />
        )}
      </motion.div>

      {/* Inner dot - stays close to cursor */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] hidden md:block"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHeader ? 6 : 5,
          height: isHeader ? 6 : 5,
          opacity: isVisible ? (isHovering ? 0 : 1) : 0,
          scale: isClicking ? 0.5 : 1,
          background: isHeader
            ? "rgba(255, 255, 255, 0.95)"
            : "rgba(255, 255, 255, 0.8)",
        }}
        transition={{
          scale: { type: "spring", damping: 15, stiffness: 500 },
          opacity: { duration: 0.15 },
        }}
      />
    </>
  );
}
