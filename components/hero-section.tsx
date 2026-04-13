'use client'

import { motion } from 'framer-motion'
import { useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function HeroSection() {
  const ref = useRef(null)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 300], [0, 100])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <motion.section
      ref={ref}
      id="home"
      style={{ y, opacity }}
      className="relative min-h-screen pt-32 pb-16 flex items-center justify-center overflow-hidden"
    >
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-96 h-96 bg-accent/3 rounded-full blur-3xl"
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto px-6 text-center relative z-10"
      >
        {/* Greeting */}
        <motion.p
          variants={itemVariants}
          className="text-accent font-bruno-ace text-lg mb-4"
        >
          Welcome to my portfolio
        </motion.p>

        {/* Main heading with emphasis */}
        <motion.div variants={itemVariants} className="mb-6">
          <h1 className="font-vidaloka text-7xl md:text-8xl font-bold mb-4">
            WAHAJ
          </h1>
          <h1 className="font-vidaloka text-7xl md:text-8xl font-bold mb-4">
            MUHAMMAD ALI
          </h1>
          <h1 className="font-vidaloka text-7xl md:text-8xl font-bold bg-gradient-to-r from-accent via-accent/80 to-accent bg-clip-text text-transparent">
            KHAN
          </h1>
        </motion.div>

        {/* Subheading */}
        <motion.div variants={itemVariants} className="mb-8">
          <p className="text-2xl md:text-3xl font-bruno-ace text-foreground/90 mb-2">
            Software Engineer & Innovator
          </p>
          <p className="text-lg font-open-sans text-foreground/70">
            Crafting digital experiences with code, strategy, and vision
          </p>
        </motion.div>

        {/* Description */}
        <motion.div variants={itemVariants} className="max-w-2xl mx-auto mb-12">
          <p className="text-foreground/60 font-open-sans leading-relaxed text-base">
            Third-year Software Engineering student at{' '}
            <span className="text-accent font-semibold">University of Karachi (UBIT)</span>
            {' '}with a passion for mobile development, business operations, and strategic innovation. I combine technical excellence with entrepreneurial mindset to build impactful solutions.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#about"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-accent text-background font-open-sans font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-accent/50"
          >
            Learn More
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-accent text-accent font-open-sans font-semibold rounded-lg hover:bg-accent/10 transition-all"
          >
            Get in Touch
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <svg
            className="w-6 h-6 text-accent"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
