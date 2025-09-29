"use client"

import React from 'react'
import { Button } from '../ui/button'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'

const Hero = () => {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-black to-zinc-900"
          animate={{
            background: [
              'linear-gradient(to bottom right, rgb(9, 9, 11), rgb(0, 0, 0), rgb(24, 24, 27))',
              'linear-gradient(to bottom right, rgb(24, 24, 27), rgb(9, 9, 11), rgb(0, 0, 0))',
              'linear-gradient(to bottom right, rgb(9, 9, 11), rgb(0, 0, 0), rgb(24, 24, 27))',
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />

        {/* Background Image with Parallax */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-overlay"
          style={{
            backgroundImage: "url('/images/adr.png')",
            backgroundPosition: "center",
            y: useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
          }}
        />
      </motion.div>

      {/* Liquid glass orbs */}
      <div className="absolute inset-0 z-[5] overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-gradient-to-br from-primary/30 to-emerald-500/20 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-primary/20 to-blue-500/10 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-emerald-500/10 to-primary/10 blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Glassmorphic overlay grid */}
      <div className="absolute inset-0 z-10 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px'
        }} />
      </div>

      {/* Content */}
      <motion.div
        className="container max-w-7xl mx-auto px-3 sm:px-4 relative z-20"
        style={{ opacity }}
      >
        <div className="max-w-4xl mx-auto">
          {/* Glassmorphic card container */}
          <motion.div
            className="relative backdrop-blur-2xl bg-white/[0.02] border border-white/[0.05] rounded-3xl p-6 sm:p-12 shadow-2xl"
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 rounded-3xl opacity-0"
              animate={{
                opacity: [0, 0.5, 0],
                background: [
                  'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                  'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.h1
              className="text-3xl sm:text-5xl md:text-7xl font-bold text-white mb-3 sm:mb-6 leading-[1.1] tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.span
                className="block bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent"
                animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                style={{ backgroundSize: '200% 100%' }}
              >
                ADR Society
              </motion.span>
              <motion.span
                className="block text-lg sm:text-xl md:text-2xl font-light text-white/60 mt-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Ahmadu Bello University, Zaria
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-sm sm:text-base md:text-lg text-white/70 mb-6 sm:mb-10 max-w-2xl leading-relaxed font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Fostering excellence in alternative dispute resolution since 1982
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-8 sm:mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Button
                  className="w-full sm:w-auto bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-500 text-white font-medium px-6 sm:px-8 py-4 sm:py-6 rounded-2xl shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 text-sm border border-white/10"
                  asChild
                >
                  <Link href="/join">Become a Member</Link>
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Button
                  variant="outline"
                  className="w-full sm:w-auto border border-white/20 bg-white/5 backdrop-blur-xl text-white hover:bg-white/10 hover:border-white/30 font-medium px-6 sm:px-8 py-4 sm:py-6 rounded-2xl transition-all duration-300 text-sm"
                  asChild
                >
                  <Link href="/about">Discover More</Link>
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats - Ultra minimal on mobile */}
            <motion.div
              className="grid grid-cols-3 gap-2 sm:gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              {[
                { label: 'Members', value: '1000+' },
                { label: 'Events', value: '200+' },
                { label: 'Years', value: '40+' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="group relative overflow-hidden backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-2xl p-3 sm:p-4 transition-all duration-300"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1 + (i * 0.1), duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{
                    y: -8,
                    backgroundColor: 'rgba(255,255,255,0.06)',
                    borderColor: 'rgba(255,255,255,0.2)',
                    transition: { type: "spring", stiffness: 400, damping: 17 }
                  }}
                >
                  {/* Hover glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  <div className="relative">
                    <p className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-br from-white to-white/60 bg-clip-text text-transparent">{stat.value}</p>
                    <p className="text-[10px] sm:text-xs text-white/50 font-medium tracking-wide mt-0.5 sm:mt-1">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Minimal scroll indicator */}
      <motion.div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{ opacity }}
      >
        <motion.div
          className="w-5 h-8 border border-white/30 rounded-full flex justify-center backdrop-blur-sm"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <motion.div
            className="w-1 h-2 bg-gradient-to-b from-primary to-emerald-400 rounded-full mt-2"
            animate={{
              y: [0, 3, 0],
              opacity: [1, 0.3, 1]
            }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Hero
