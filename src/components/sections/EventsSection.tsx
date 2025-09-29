"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import Link from "next/link"

const events = [
  {
    date: "Oct 15",
    title: "Introduction to Mediation",
    type: "Workshop",
    month: "Oct",
    day: "15",
    description: "Learn the basics of mediation and conflict resolution in this introductory workshop."
  },
  {
    date: "Nov 05",
    title: "Negotiation Techniques",
    type: "Workshop",
    month: "Nov",
    day: "05",
    description: "Master essential negotiation skills and strategies in this hands-on session."
  },
  {
    date: "Dec 12",
    title: "ADR in Corporate Settings",
    type: "Seminar",
    month: "Dec",
    day: "12",
    description: "Explore how ADR can effectively resolve corporate and commercial disputes."
  }
];

function EventCard({ event, index }: { event: typeof events[0]; index: number }) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3, -3]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3, 3]), { stiffness: 300, damping: 30 })

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseXPos = e.clientX - rect.left
    const mouseYPos = e.clientY - rect.top
    const xPct = (mouseXPos / width - 0.5)
    const yPct = (mouseYPos / height - 0.5)
    mouseX.set(xPct)
    mouseY.set(yPct)
  }

  function handleMouseLeave() {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="group relative h-full"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: 1.02, y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* Glassmorphic card */}
        <div className="relative h-full backdrop-blur-2xl bg-white/40 dark:bg-black/20 border border-white/20 rounded-3xl overflow-hidden">
          {/* Ambient glow */}
          <motion.div
            className="absolute -inset-[100px] bg-gradient-to-br from-primary/20 via-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-700"
            style={{ transform: "translateZ(-50px)" }}
          />

          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100"
            initial={false}
            animate={{
              background: [
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
              ],
              backgroundPosition: ['-200% 0', '200% 0'],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />

          {/* Animated gradient header */}
          <div className="relative h-32 sm:h-40 overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-primary/30 via-emerald-500/20 to-primary/20"
              animate={{
                background: [
                  'linear-gradient(135deg, rgba(16,138,0,0.3) 0%, rgba(16,185,129,0.2) 50%, rgba(16,138,0,0.2) 100%)',
                  'linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(16,138,0,0.3) 50%, rgba(16,185,129,0.2) 100%)',
                  'linear-gradient(135deg, rgba(16,138,0,0.3) 0%, rgba(16,185,129,0.2) 50%, rgba(16,138,0,0.2) 100%)',
                ]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Date badge with glassmorphism */}
            <motion.div
              className="absolute top-3 sm:top-4 left-3 sm:left-4 backdrop-blur-xl bg-white/30 dark:bg-black/30 border border-white/20 rounded-2xl px-3 sm:px-4 py-2 sm:py-3 shadow-lg"
              whileHover={{ scale: 1.05, rotate: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <div className="text-center">
                <p className="text-[10px] sm:text-xs font-bold text-primary/80 uppercase tracking-wider">{event.month}</p>
                <p className="text-xl sm:text-2xl font-bold bg-gradient-to-br from-primary to-emerald-600 bg-clip-text text-transparent leading-none">{event.day}</p>
              </div>
            </motion.div>

            {/* Decorative particles */}
            <motion.div
              className="absolute top-1/2 right-8 w-2 h-2 rounded-full bg-primary/40"
              animate={{
                y: [-10, 10, -10],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-8 right-16 w-1.5 h-1.5 rounded-full bg-emerald-500/40"
              animate={{
                y: [10, -10, 10],
                opacity: [0.3, 0.9, 0.3],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            />
          </div>

          {/* Content */}
          <div className="relative p-4 sm:p-6" style={{ transform: "translateZ(50px)" }}>
            {/* Category tag */}
            <motion.div
              className="inline-flex items-center mb-3 backdrop-blur-xl bg-gradient-to-r from-primary/20 to-emerald-500/20 border border-primary/20 rounded-xl px-3 py-1.5"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-emerald-500 mr-2"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [1, 0.6, 1],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="text-[10px] sm:text-xs font-bold text-primary tracking-wide uppercase">{event.type}</span>
            </motion.div>

            <h3 className="text-base sm:text-lg font-bold mb-2 sm:mb-3 bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent leading-tight">
              {event.title}
            </h3>

            <p className="text-[10px] sm:text-xs text-muted-foreground/80 mb-4 sm:mb-5 leading-relaxed line-clamp-2">
              {event.description}
            </p>

            {/* CTA Button */}
            <motion.div
              whileHover={{ scale: 1.02, x: 2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Link
                href={`/events/${index + 1}`}
                className="group/btn relative inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-primary/10 to-emerald-500/10 hover:from-primary/20 hover:to-emerald-500/20 border border-primary/20 hover:border-primary/30 transition-all duration-300 overflow-hidden"
              >
                {/* Button shimmer */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover/btn:opacity-100"
                  animate={{
                    x: ['-200%', '200%'],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear",
                    repeatDelay: 0.5
                  }}
                />
                <span className="relative text-[10px] sm:text-xs font-bold text-primary">View Details</span>
                <motion.svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary relative"
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </motion.svg>
              </Link>
            </motion.div>
          </div>

          {/* Border glow on hover */}
          <motion.div
            className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(16,138,0,0.3), rgba(16,185,129,0.3))',
              padding: '1px',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  )
}

export function EventsSection() {
  return (
    <section className="relative py-16 sm:py-24 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-zinc-50 to-white dark:from-black dark:via-zinc-950 dark:to-black" />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-primary/10 to-emerald-500/5 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-emerald-500/10 to-primary/5 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -30, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container max-w-7xl mx-auto px-3 sm:px-4 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className="inline-block text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-3 sm:mb-4 text-primary/80"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Mark Your Calendar
          </motion.span>

          <motion.h2
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="block bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
              Upcoming Events
            </span>
          </motion.h2>

          {/* Animated underline */}
          <motion.div
            className="w-16 sm:w-24 h-1 bg-gradient-to-r from-primary via-emerald-500 to-primary mx-auto mb-4 sm:mb-6 rounded-full"
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />

          <motion.p
            className="text-xs sm:text-sm md:text-lg text-muted-foreground/80 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Join us for workshops, conferences, and networking events focused on ADR practices.
          </motion.p>
        </motion.div>

        {/* Event cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {events.map((event, i) => (
            <EventCard key={event.title} event={event} index={i} />
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Link
              href="/events"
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
              <span className="relative">View All Events</span>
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
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
              </motion.svg>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
} 