"use client"

import Link from "next/link"
import { MobileNav } from "./mobile-nav"
import { useState } from "react"
import { motion, useScroll, useMotionValueEvent, useTransform } from "framer-motion"
import { usePathname } from "next/navigation"

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()
  const pathname = usePathname()

  // Pages with light backgrounds that need dark text
  const lightBgPages = ['/gallery', '/about', '/members', '/resources', '/blog', '/contact']
  const isLightBgPage = lightBgPages.includes(pathname)

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 30) {
      setIsScrolled(true)
    } else {
      setIsScrolled(false)
    }
  })

  // Either we're on a light background page or we've scrolled down
  const useDarkText = isLightBgPage || isScrolled

  // Blur intensity based on scroll
  const blurAmount = useTransform(scrollY, [0, 100], [0, 20])

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isLightBgPage
          ? "backdrop-blur-2xl bg-white/70 dark:bg-black/70 border-b border-white/20 py-2 sm:py-3 shadow-lg shadow-black/5"
          : "backdrop-blur-sm bg-white/5 py-3 sm:py-4"
      }`}
    >
      {/* Ambient glow effect when scrolled */}
      {isScrolled && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 opacity-0"
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <div className="container max-w-7xl mx-auto px-3 sm:px-4 flex items-center justify-between relative">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link href="/" className="flex items-center group">
            <motion.div
              className="relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              {/* Logo glow effect */}
              <motion.div
                className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-emerald-500/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
              <span className={`relative text-lg sm:text-xl font-bold tracking-tight transition-colors duration-300 ${
                useDarkText
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-600'
                  : 'text-white'
              }`}>
                ADR Society
              </span>
            </motion.div>
          </Link>
        </motion.div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <MobileNav />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {[
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
            { name: "Events", href: "/events" },
            { name: "Members", href: "/members" },
            { name: "Resources", href: "/resources" },
            { name: "Blog", href: "/blog" },
            { name: "Contact", href: "/contact" }
          ].map((item, i) => {
            const isActive = pathname === item.href

            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={item.href}
                  className="relative group px-3 py-2 rounded-lg transition-all duration-300"
                >
                  {/* Hover background */}
                  <motion.div
                    className={`absolute inset-0 rounded-lg transition-all duration-300 ${
                      useDarkText
                        ? 'bg-black/5 group-hover:bg-black/10'
                        : 'bg-white/5 group-hover:bg-white/10'
                    }`}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                    }}
                  />

                  {/* Text */}
                  <span className={`relative text-xs font-medium tracking-wide transition-all duration-300 ${
                    useDarkText
                      ? isActive
                        ? 'text-primary'
                        : 'text-foreground/70 group-hover:text-foreground'
                      : isActive
                        ? 'text-white'
                        : 'text-white/70 group-hover:text-white'
                  }`}>
                    {item.name}
                  </span>

                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r ${
                        useDarkText
                          ? 'from-primary/50 via-primary to-emerald-500/50'
                          : 'from-white/50 via-white to-white/50'
                      }`}
                      layoutId="activeNav"
                      initial={{ width: 0 }}
                      animate={{ width: '60%' }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}

                  {/* Hover glow effect */}
                  <motion.div
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500"
                  />
                </Link>
              </motion.div>
            )
          })}

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="ml-2"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Link
                href="/join"
                className="relative group px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-emerald-600 text-white text-xs font-medium shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 overflow-hidden"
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
                <span className="relative">Join Now</span>
              </Link>
            </motion.div>
          </motion.div>
        </nav>
      </div>
    </motion.header>
  )
} 