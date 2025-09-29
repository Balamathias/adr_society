"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { useRef } from "react"

const missionPoints = [
  "Promote understanding of ADR methods in legal education",
  "Develop practical skills through workshops and simulations",
  "Build connections with ADR professionals and organizations",
  "Support research and development in dispute resolution techniques"
];

export function MissionSection() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <section ref={containerRef} className="relative py-16 sm:py-24 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-zinc-50 to-white dark:from-black dark:via-zinc-950 dark:to-black" />

      {/* Floating gradient orbs */}
      <motion.div
        className="absolute top-1/4 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary/15 to-emerald-500/10 blur-3xl"
        style={{ y }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-tl from-emerald-500/15 to-primary/10 blur-3xl"
        style={{ y: useTransform(y, (value) => -value) }}
      />

      <div className="container max-w-7xl mx-auto px-3 sm:px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Image side with glassmorphic frame */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative group">
              {/* Main glassmorphic container */}
              <motion.div
                className="relative overflow-hidden rounded-3xl"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {/* Glassmorphic border */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/30 via-white/10 to-white/30 p-[1px] z-10 pointer-events-none">
                  <div className="w-full h-full rounded-3xl bg-transparent" />
                </div>

                {/* Image container */}
                <div className="relative h-[400px] sm:h-[500px] rounded-3xl overflow-hidden">
                  {/* Background Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: "url('https://images.unsplash.com/photo-1521587760476-6c12a4b040da')",
                    }}
                  />

                  {/* Gradient overlays */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/50 via-primary/30 to-transparent mix-blend-multiply" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Glassmorphic quote card */}
                  <motion.div
                    className="absolute bottom-6 left-6 right-6 backdrop-blur-2xl bg-white/10 border border-white/20 rounded-2xl p-4 sm:p-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  >
                    {/* Quote icon */}
                    <motion.div
                      className="absolute -top-3 -left-3 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center shadow-lg"
                      animate={{
                        rotate: [0, 5, 0, -5, 0],
                      }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </motion.div>

                    <blockquote className="text-sm sm:text-base text-white font-light leading-relaxed mb-2 sm:mb-3">
                      "Empowering students with the skills to resolve disputes amicably and effectively."
                    </blockquote>
                    <p className="text-xs sm:text-sm text-white/70 font-medium">— ADR Society Founder</p>
                  </motion.div>
                </div>
              </motion.div>

              {/* Ambient glow */}
              <motion.div
                className="absolute -inset-8 bg-gradient-to-br from-primary/20 via-transparent to-emerald-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"
              />
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2"
          >
            <motion.span
              className="inline-block text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-3 sm:mb-4 text-primary/80"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Our Purpose
            </motion.span>

            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                Our Mission
              </span>
            </motion.h2>

            {/* Animated underline */}
            <motion.div
              className="w-16 sm:w-20 h-1 bg-gradient-to-r from-primary to-emerald-500 mb-6 sm:mb-8 rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />

            <motion.p
              className="text-xs sm:text-sm md:text-base text-muted-foreground/80 mb-6 sm:mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              The ADR Society of Ahmadu Bello University aims to educate, advocate, and implement alternative dispute resolution techniques, fostering a culture of peaceful conflict resolution.
            </motion.p>

            {/* Mission points with glassmorphic cards */}
            <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
              {missionPoints.map((item, i) => (
                <motion.li
                  key={i}
                  className="group relative"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + (i * 0.1), duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-start gap-3 backdrop-blur-xl bg-white/40 dark:bg-black/20 border border-white/20 rounded-2xl p-3 sm:p-4 hover:bg-white/60 dark:hover:bg-black/30 transition-all duration-300 hover:translate-x-2">
                    {/* Check icon with gradient */}
                    <motion.div
                      className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center mt-0.5"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3 h-3 sm:w-4 sm:h-4 text-white">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </motion.div>
                    <span className="text-xs sm:text-sm text-foreground/90 leading-relaxed">{item}</span>
                  </div>
                </motion.li>
              ))}
            </ul>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Link
                  href="/mission"
                  className="group relative inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl bg-gradient-to-r from-primary to-emerald-600 text-white text-xs sm:text-sm font-medium shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 overflow-hidden"
                >
                  {/* Shimmer effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    animate={{
                      x: ['-200%', '200%'],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                      repeatDelay: 1
                    }}
                  />
                  <span className="relative">Our Full Mission Statement</span>
                  <motion.svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-4 h-4 relative"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </motion.svg>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}