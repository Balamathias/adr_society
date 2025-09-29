"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useState } from "react"

const testimonials = [
  {
    quote: "Being part of the ADR Society has significantly enhanced my understanding of mediation and arbitration practices.",
    name: "Amina Ibrahim",
    role: "Law Student, 400 Level"
  },
  {
    quote: "The practical skills I gained through ADR Society workshops have been invaluable in my early legal career.",
    name: "Mohammed Bello",
    role: "Recent Graduate"
  },
  {
    quote: "The ADR Society provides an excellent platform for networking with professionals in the field of alternative dispute resolution.",
    name: "Chika Okonkwo",
    role: "Law Student, 300 Level"
  }
]

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2, -2]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-2, 2]), { stiffness: 300, damping: 30 })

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

  // Get initials for avatar
  const initials = testimonial.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()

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
        <div className="relative h-full backdrop-blur-2xl bg-white/40 dark:bg-black/20 border border-white/20 rounded-3xl p-6 sm:p-8 overflow-hidden">
          {/* Ambient glow */}
          <motion.div
            className="absolute -inset-[100px] bg-gradient-to-br from-primary/20 via-transparent to-emerald-500/20 opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-700"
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

          {/* Content */}
          <div className="relative" style={{ transform: "translateZ(50px)" }}>
            {/* Floating quote marks */}
            <motion.div
              className="absolute -top-2 -left-2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary/30 to-emerald-500/30 backdrop-blur-xl flex items-center justify-center shadow-lg"
              animate={{
                rotate: [0, 5, 0, -5, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </motion.div>

            {/* Quote text */}
            <blockquote className="relative mb-6 sm:mb-8 mt-6 sm:mt-8">
              <p className="text-xs sm:text-sm md:text-base text-foreground/90 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
            </blockquote>

            {/* Author section */}
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Avatar with animated gradient */}
              <motion.div
                className="relative flex-shrink-0"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden">
                  {/* Animated gradient background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/30 to-emerald-500/30"
                    animate={{
                      background: [
                        'linear-gradient(135deg, rgba(16,138,0,0.3) 0%, rgba(16,185,129,0.3) 100%)',
                        'linear-gradient(135deg, rgba(16,185,129,0.3) 0%, rgba(16,138,0,0.3) 100%)',
                        'linear-gradient(135deg, rgba(16,138,0,0.3) 0%, rgba(16,185,129,0.3) 100%)',
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                  {/* Glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/40 to-emerald-500/40 blur-lg opacity-50"
                  />
                  {/* Initials */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm sm:text-base font-bold bg-gradient-to-br from-primary to-emerald-600 bg-clip-text text-transparent">
                      {initials}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Name and role */}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm sm:text-base font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent truncate">
                  {testimonial.name}
                </h4>
                <p className="text-[10px] sm:text-xs text-primary/80 font-medium truncate">
                  {testimonial.role}
                </p>
              </div>
            </div>

            {/* Decorative particle */}
            <motion.div
              className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-primary/30"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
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

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="relative py-16 sm:py-24 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-50 via-white to-zinc-50 dark:from-zinc-950 dark:via-black dark:to-zinc-950" />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-primary/10 to-emerald-500/5 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, -50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 left-0 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-emerald-500/10 to-primary/5 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 30, 0],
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
            Testimonials
          </motion.span>

          <motion.h2
            className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="block bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
              What Our Members Say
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
            Hear from our members about how the ADR Society has impacted their academic and professional journeys.
          </motion.p>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={i} />
          ))}
        </div>

        {/* Carousel indicators */}
        <motion.div
          className="flex justify-center gap-2 mt-8 sm:mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {testimonials.map((_, i) => (
            <motion.button
              key={i}
              className="relative w-2 h-2 rounded-full overflow-hidden"
              onClick={() => setActiveIndex(i)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div
                className="absolute inset-0 bg-primary/30"
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary to-emerald-500"
                initial={false}
                animate={{
                  scale: activeIndex === i ? 1 : 0,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  )
} 