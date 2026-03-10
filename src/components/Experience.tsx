"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const experiences = [
  {
    company: "Liklot",
    role: "MERN Stack Developer / AI Strategist",
    duration: "2025 — Present",
    type: "Current",
    description:
      "Leading frontend and backend development of the core product. Owning features end-to-end from database design to UI implementation. Working closely with the founding team to shape product direction and technical architecture. Also served as an AI strategist, leveraging Claude to build automations and streamline workflows across the product.",
    highlights: [
      "Full-stack product development",
      "AI strategy & automation with Claude",
      "Architecture & technical decisions",
    ],
  },
  {
    company: "CORPAIA",
    role: "MERN Stack Developer",
    duration: "2025",
    type: "Previous",
    description:
      "Developed and maintained production web applications serving real users. Built RESTful APIs, implemented authentication systems, and created responsive frontend interfaces. Gained hands-on experience with AI agentic workflows and automation, exploring how AI tools can enhance development processes and product capabilities.",
    highlights: [
      "Production application development",
      "REST API design & implementation",
      "AI agentic workflows & automation",
    ],
  },
  {
    company: "Bridgeon",
    role: "Web Development Intern",
    duration: "2024",
    type: "Internship",
    description:
      "Kickstarted my professional development career by learning modern web technologies and best practices. Built projects using the MERN stack, gained experience with version control, agile workflows, and collaborative development.",
    highlights: [
      "MERN stack foundations",
      "Agile development practices",
      "Collaborative coding",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mb-16"
        >
          <motion.p
            variants={fadeInUp}
            className="font-mono text-xs text-muted tracking-widest uppercase mb-4"
          >
            Experience
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl font-bold tracking-tight"
          >
            Where I&apos;ve worked
          </motion.h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px timeline-line" />

          <div className="space-y-10 sm:space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-6 sm:pl-8 md:pl-20"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-0 md:left-8 top-2 -translate-x-1/2 ${
                    index === 0 ? "w-3 h-3" : "w-2 h-2"
                  } rounded-full ${
                    index === 0
                      ? "bg-foreground ring-4 ring-foreground/10"
                      : "bg-white/30"
                  }`}
                />

                <div className="group">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3">
                    <h3 className="text-xl font-semibold text-foreground">
                      {exp.company}
                    </h3>
                    {index === 0 && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase border border-emerald-500/20 text-emerald-400 bg-emerald-500/5 w-fit">
                        {exp.type}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-4">
                    <p className="text-sm text-muted">{exp.role}</p>
                    <span className="hidden sm:block text-white/10">
                      /
                    </span>
                    <p className="text-sm font-mono text-muted/60">
                      {exp.duration}
                    </p>
                  </div>

                  <p className="text-sm text-muted/80 leading-relaxed mb-4 max-w-2xl">
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="text-[11px] font-mono text-muted/60 px-2.5 py-1 bg-white/[0.03] border border-white/[0.05] rounded-md"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
