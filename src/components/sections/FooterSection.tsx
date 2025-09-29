"use client"

import { motion } from "framer-motion"
import Link from "next/link"

const footerLinks = {
  quickLinks: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Events", href: "/events" },
    { name: "Resources", href: "/resources" },
  ],
  contact: [
    "Faculty of Law",
    "Ahmadu Bello University",
    "Zaria, Nigeria",
    "info@adrsociety.org"
  ]
}

const socialLinks = [
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
      </svg>
    )
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    )
  },
  {
    name: "Twitter",
    href: "#",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
      </svg>
    )
  }
]

export function FooterSection() {
  return (
    <footer className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 via-black to-black" />

      {/* Gradient border at top */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(16,138,0,0.5), rgba(16,185,129,0.5), rgba(16,138,0,0.5), transparent)',
        }}
        animate={{
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle gradient orbs */}
      <motion.div
        className="absolute -top-40 right-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-primary/5 to-emerald-500/5 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content */}
      <div className="container max-w-7xl mx-auto px-3 sm:px-4 relative z-10">
        {/* Main footer content */}
        <div className="py-10 sm:py-12 md:py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* Brand section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link href="/" className="inline-block group mb-4 sm:mb-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                    ADR Society
                  </h3>
                  <motion.div
                    className="h-0.5 bg-gradient-to-r from-primary to-emerald-500 mt-1 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: '60%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  />
                </motion.div>
              </Link>
              <p className="text-[10px] sm:text-xs text-white/60 leading-relaxed">
                Promoting peaceful resolutions through education, advocacy, and community.
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="text-sm sm:text-base font-bold text-white mb-3 sm:mb-4">Quick Links</h4>
              <ul className="space-y-2 sm:space-y-3">
                {footerLinks.quickLinks.map((link, i) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + (i * 0.05) }}
                  >
                    <Link
                      href={link.href}
                      className="group relative inline-flex items-center text-[10px] sm:text-xs text-white/60 hover:text-white transition-colors duration-300"
                    >
                      <motion.div
                        className="absolute -left-2 w-1 h-1 rounded-full bg-gradient-to-r from-primary to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                      <span className="relative">
                        {link.name}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-sm sm:text-base font-bold text-white mb-3 sm:mb-4">Contact</h4>
              <ul className="space-y-2 sm:space-y-3">
                {footerLinks.contact.map((item, i) => (
                  <motion.li
                    key={i}
                    className="text-[10px] sm:text-xs text-white/60 leading-relaxed"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + (i * 0.05) }}
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 className="text-sm sm:text-base font-bold text-white mb-3 sm:mb-4">Follow Us</h4>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    className="group relative"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + (i * 0.1) }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.name}
                  >
                    {/* Glassmorphic container */}
                    <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-white/20 flex items-center justify-center transition-all duration-300 overflow-hidden">
                      {/* Hover glow */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-primary/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                      {/* Icon */}
                      <div className="relative w-4 h-4 sm:w-5 sm:h-5 text-white/60 group-hover:text-white transition-colors duration-300">
                        {social.icon}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Newsletter signup teaser */}
              <motion.div
                className="mt-6 sm:mt-8 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-3 sm:p-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <p className="text-[10px] sm:text-xs text-white/60 mb-2">
                  Stay updated with our latest news and events
                </p>
                <motion.button
                  className="w-full text-[10px] sm:text-xs font-bold text-primary hover:text-emerald-500 transition-colors duration-300 text-left flex items-center gap-1"
                  whileHover={{ x: 2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  Subscribe to Newsletter
                  <motion.svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className="w-3 h-3"
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </motion.svg>
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          className="border-t border-white/5 py-6 sm:py-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            {/* Copyright */}
            <p className="text-[10px] sm:text-xs text-white/40 text-center sm:text-left">
              © {new Date().getFullYear()} ADR Society, Ahmadu Bello University. All rights reserved.
            </p>

            {/* Additional links */}
            <div className="flex items-center gap-4 sm:gap-6">
              {["Privacy", "Terms", "Cookies"].map((item, i) => (
                <motion.a
                  key={item}
                  href="#"
                  className="text-[10px] sm:text-xs text-white/40 hover:text-white/80 transition-colors duration-300"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.6 + (i * 0.05) }}
                  whileHover={{ scale: 1.05 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Made with love indicator */}
          <motion.div
            className="mt-4 sm:mt-6 flex items-center justify-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <span className="text-[10px] text-white/30">Made with</span>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg className="w-3 h-3 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </motion.div>
            <span className="text-[10px] text-white/30">by ADR Society</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative gradient line at bottom */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(16,138,0,0.3), rgba(16,185,129,0.3), rgba(16,138,0,0.3), transparent)',
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </footer>
  );
} 