"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const techStack = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "TypeScript",
  "Tailwind CSS",
  "Redux",
  "REST APIs",
  "Git",
  "Hostinger",
  "claude",

];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-[1fr_1.2fr] gap-8 md:gap-16 items-start"
        >
          {/* Left */}
          <div>
            <motion.p
              variants={fadeInUp}
              className="font-mono text-xs text-muted tracking-widest uppercase mb-4"
            >
              About
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl sm:text-4xl font-bold tracking-tight mb-6"
            >
              Building products,
              <br />
              <span className="text-muted">not just features.</span>
            </motion.h2>
            <motion.div
              variants={fadeInUp}
              className="w-12 h-px bg-white/[0.15]"
            />
          </div>

          {/* Right */}
          <div>
            <motion.p
              variants={fadeInUp}
              className="text-muted leading-relaxed mb-6"
            >
              I&apos;m a MERN Stack Developer with hands-on experience across
              startups and fast-paced product teams. My journey started at
              Bridgeon as an intern, where I built my foundation in modern web
              development. At CORPAIA, I worked on production-grade applications,
              sharpening my skills in building scalable systems with real users.
            </motion.p>
            <motion.p
              variants={fadeInUp}
              className="text-muted leading-relaxed mb-6"
            >
              At{" "}
              <span className="text-foreground font-medium">Liklot</span>, a
              real-time Bitcoin charting and exchange platform, I worked as both
              a developer and a product thinker - owning features end-to-end,
              making architecture decisions, and shipping code that directly
              impacts the product. I thrive in environments where engineering
              meets product thinking.
            </motion.p>
            <motion.p
              variants={fadeInUp}
              className="text-muted leading-relaxed mb-10"
            >
              I don&apos;t just write code from scratch , I also leverage AI tools
              like Claude to accelerate development, build automations, and ship
              faster without compromising quality. Whether it&apos;s designing a
              database schema, building responsive interfaces, or automating
              workflows - I bring a pragmatic, modern approach to every problem.
            </motion.p>

            {/* Tech Stack */}
            <motion.div variants={fadeInUp}>
              <p className="font-mono text-xs text-muted tracking-widest uppercase mb-4">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-xs font-mono text-muted bg-white/[0.04] border border-white/[0.06] rounded-md hover:border-white/[0.15] hover:text-foreground transition-all duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
