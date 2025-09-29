"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion"

const images = [
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    alt: "Modern house with pool",
  },
  {
    src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    alt: "Luxury waterfront home",
  },
  {
    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    alt: "Contemporary suburban house",
  },
]

export function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 300, damping: 30 })
  const springY = useSpring(mouseY, { stiffness: 300, damping: 30 })

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const next = () => {
    setDirection(1)
    setCurrentIndex((currentIndex + 1) % images.length)
  }

  const previous = () => {
    setDirection(-1)
    setCurrentIndex((currentIndex - 1 + images.length) % images.length)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) / 20
    const y = (e.clientY - rect.top - rect.height / 2) / 20
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? 45 : -45,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction < 0 ? 45 : -45,
    }),
  }

  return (
    <div className="relative w-full max-w-5xl mx-auto group">
      {/* Main carousel container with glassmorphic frame */}
      <motion.div
        className="relative overflow-hidden rounded-3xl"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          perspective: 1200,
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Glassmorphic border effect */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/20 via-white/5 to-white/20 p-[1px] z-10 pointer-events-none">
          <div className="w-full h-full rounded-3xl bg-black/40 backdrop-blur-sm" />
        </div>

        {/* Image container */}
        <div className="aspect-[16/10] sm:aspect-[21/9] relative bg-black/50">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.5 },
                scale: { duration: 0.5 },
                rotateY: { duration: 0.5 },
              }}
              className="absolute inset-0"
              style={{
                rotateX: springY,
                rotateY: springX,
              }}
            >
              {/* Image glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-emerald-500/20 blur-3xl opacity-50 z-0"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              <Image
                src={images[currentIndex].src}
                alt={images[currentIndex].alt}
                fill
                priority
                className="object-cover rounded-3xl"
              />

              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 rounded-3xl" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation buttons - Minimal glassmorphic design */}
        <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2 sm:px-4 z-20">
          <motion.button
            onClick={previous}
            className="group/btn relative backdrop-blur-xl bg-white/10 hover:bg-white/20 border border-white/20 rounded-full p-2 sm:p-3 transition-all duration-300 shadow-lg"
            whileHover={{ scale: 1.1, x: -4 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            {/* Button glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/30 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity blur-md" />
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-white relative z-10" />
          </motion.button>

          <motion.button
            onClick={next}
            className="group/btn relative backdrop-blur-xl bg-white/10 hover:bg-white/20 border border-white/20 rounded-full p-2 sm:p-3 transition-all duration-300 shadow-lg"
            whileHover={{ scale: 1.1, x: 4 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            {/* Button glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-l from-primary/30 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity blur-md" />
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-white relative z-10" />
          </motion.button>
        </div>

        {/* Progress indicators - Ultra minimal */}
        <motion.div
          className="absolute bottom-3 sm:bottom-6 left-0 right-0 flex justify-center gap-1.5 sm:gap-2 z-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {images.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1)
                setCurrentIndex(index)
              }}
              className="group/dot relative"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              {/* Active indicator with animated fill */}
              {index === currentIndex ? (
                <motion.div className="relative">
                  {/* Outer glow */}
                  <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-emerald-500 blur-sm"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  {/* Main bar */}
                  <div className="relative w-8 sm:w-12 h-1 sm:h-1.5 rounded-full backdrop-blur-sm bg-white/20 border border-white/30 overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary via-emerald-500 to-primary rounded-full"
                      initial={{ x: "-100%" }}
                      animate={{ x: "0%" }}
                      transition={{ duration: 6, ease: "linear" }}
                      style={{ backgroundSize: "200% 100%" }}
                    />
                  </div>
                </motion.div>
              ) : (
                // Inactive dots
                <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full backdrop-blur-sm bg-white/30 border border-white/40 group-hover/dot:bg-white/50 transition-all duration-300" />
              )}
            </motion.button>
          ))}
        </motion.div>
      </motion.div>

      {/* Ambient glow beneath carousel */}
      <motion.div
        className="absolute -inset-8 bg-gradient-to-br from-primary/10 via-transparent to-emerald-500/10 blur-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
      />
    </div>
  )
}
