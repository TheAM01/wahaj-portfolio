'use client'

import { motion } from 'framer-motion'
import { useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function WhatIDoSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  })

  const services = [
    {
      title: 'Mobile Development',
      description: 'Expert in Flutter development with industry best practices from professional internship experience',
      icon: '📱',
    },
    {
      title: 'Business Operations',
      description: 'Strategic management of retail enterprises with expertise in loss prevention and inventory systems',
      icon: '🏢',
    },
    {
      title: 'System Architecture',
      description: 'Designing and deploying integrated POS ecosystems and robust technology solutions',
      icon: '⚙️',
    },
    {
      title: 'Strategic Consulting',
      description: 'Business roadmap development and market strategy that drives scalable growth',
      icon: '🎯',
    },
  ]

  return (
    <motion.section
      ref={ref}
      id="about"
      className="py-32 px-6 relative overflow-hidden"
    >
      {/* Background accent */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 text-center"
        >
          <motion.h2 className="font-vidaloka text-5xl md:text-6xl font-bold mb-4">
            What I <span className="text-accent">Do</span>
          </motion.h2>
          <p className="text-foreground/60 font-open-sans text-lg max-w-2xl mx-auto">
            A comprehensive blend of technical expertise and business acumen that sets me apart in the digital landscape
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              viewport={{ once: true, margin: '-100px' }}
              whileHover={{ y: -10 }}
              className="group p-8 rounded-xl bg-card/50 border border-border hover:border-accent/50 transition-all duration-300"
            >
              <motion.div
                className="text-5xl mb-4 inline-block"
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {service.icon}
              </motion.div>

              <h3 className="font-bruno-ace text-2xl mb-3 text-foreground group-hover:text-accent transition-colors">
                {service.title}
              </h3>

              <p className="text-foreground/70 font-open-sans leading-relaxed">
                {service.description}
              </p>

              {/* Animated line on hover */}
              <motion.div
                className="h-1 bg-gradient-to-r from-accent to-accent/40 rounded-full mt-4"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mt-24 grid grid-cols-3 gap-6"
        >
          {[
            { number: '1+', label: 'Year Experience' },
            { number: '100%', label: 'Commitment' },
            { number: '∞', label: 'Growth Mindset' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-6 rounded-lg bg-card/30 border border-border/50"
              whileHover={{ scale: 1.05, borderColor: '#ff8c42' }}
            >
              <p className="font-bruno-ace text-3xl text-accent mb-2">{stat.number}</p>
              <p className="text-foreground/60 font-open-sans text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
