"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

interface LiveProject {
  name: string;
  url: string;
  description: string;
  role: string;
}

const liveProjects: LiveProject[] = [
  {
    name: "Al Afdhal",
    url: "https://www.alafdhal.qa",
    description: "A professional website built for Al Afdhal based in Qatar.",
    role: "Developer",
  },
  {
    name: "Mendiv",
    url: "https://www.mendiv.com",
    description: "A professional website built for Mendiv.",
    role: "Developer",
  },
  {
    name: "MM Gurukkals",
    url: "https://www.mmgurukkals.com",
    description: "A professional website built for MM Gurukkals.",
    role: "Developer",
  },
];

export default function LiveProjects() {
  return (
    <section className="py-12 sm:py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mb-12"
        >
          <motion.p
            variants={fadeInUp}
            className="font-mono text-xs text-muted tracking-widest uppercase mb-4"
          >
            Live Work
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-2xl sm:text-3xl font-bold tracking-tight mb-3"
          >
            Projects in production
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-muted max-w-lg text-sm">
            Real-world projects I&apos;ve worked on that are live and in use.
          </motion.p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {liveProjects.map((project, index) => (
            <motion.a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative p-4 sm:p-6 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-500"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                  <h3 className="font-medium text-foreground group-hover:text-white transition-colors">
                    {project.name}
                  </h3>
                </div>
                <svg
                  className="w-4 h-4 text-muted/40 group-hover:text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                  />
                </svg>
              </div>

              <p className="text-sm text-muted/70 leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex items-center justify-between text-xs text-muted/50">
                <span className="font-mono">{project.role}</span>
                <span className="font-mono text-green-500/70">live</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
