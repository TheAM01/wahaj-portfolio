'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Footer() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)

  const socialLinks = [
    { 
      name: 'LinkedIn', 
      url: 'https://linkedin.com', 
      icon: '💼',
      label: 'linkedin.com',
    },
    { 
      name: 'GitHub', 
      url: 'https://github.com', 
      icon: '💻',
      label: 'github.com',
    },
    { 
      name: 'Twitter', 
      url: 'https://twitter.com', 
      icon: '𝕏',
      label: '@wahaj',
    },
    { 
      name: 'Email', 
      url: 'mailto:contact@wahaj.dev', 
      icon: '✉️',
      label: 'Get in touch',
    },
  ]

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
  ]

  return (
    <motion.footer
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative py-24 px-6 border-t border-border/50 mt-12"
    >
      {/* Background accent */}
      <motion.div
        className="absolute inset-0 -z-10 w-full h-full"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="max-w-6xl mx-auto">
        {/* Main footer content */}
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="font-vidaloka text-2xl font-bold text-accent mb-4">
              WAHAJ
            </h3>
            <p className="text-foreground/60 font-open-sans text-sm leading-relaxed">
              Software Engineer crafting digital solutions with innovation and excellence.
            </p>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bruno-ace text-lg text-foreground mb-4">
              Navigation
            </h4>
            <div className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  whileHover={{ x: 5 }}
                  className="block text-foreground/60 hover:text-accent font-open-sans text-sm transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bruno-ace text-lg text-foreground mb-4">
              Contact
            </h4>
            <div className="space-y-2">
              <p className="text-foreground/60 font-open-sans text-sm">
                Karachi, Pakistan
              </p>
              <p className="text-foreground/60 font-open-sans text-sm">
                University of Karachi, UBIT
              </p>
              <motion.a
                href="mailto:hello@wahaj.dev"
                whileHover={{ color: '#ff8c42' }}
                className="block text-foreground/60 font-open-sans text-sm transition-colors"
              >
                hello@wahaj.dev
              </motion.a>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bruno-ace text-lg text-foreground mb-4">
              Let&apos;s Connect
            </h4>
            <motion.a
              href="mailto:hello@wahaj.dev"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-2 bg-accent text-background font-open-sans font-semibold rounded-lg hover:shadow-lg hover:shadow-accent/50 transition-all text-sm"
            >
              Get in Touch
              <span>→</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="py-8 border-t border-border/50"
        >
          <p className="text-foreground/60 font-open-sans text-sm mb-6">
            Follow my journey across the web
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredLink(link.name)}
                onMouseLeave={() => setHoveredLink(null)}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="group relative"
              >
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border/50 hover:border-accent/50 transition-all">
                  <span className="text-xl">{link.icon}</span>
                  <span
                    className={`font-open-sans text-sm font-medium transition-colors ${
                      hoveredLink === link.name ? 'text-accent' : 'text-foreground/70'
                    }`}
                  >
                    {link.label}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-border/50 text-center"
        >
          <p className="text-foreground/50 font-open-sans text-sm">
            © {new Date().getFullYear()} Wahaj Muhammad Ali Khan. Crafted with passion and code.
          </p>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mt-4 text-2xl"
          >
            💡
          </motion.div>
        </motion.div>
      </div>
    </motion.footer>
  )
}
