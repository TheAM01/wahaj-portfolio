'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useScroll, useTransform } from 'framer-motion'

export default function AboutExperienceSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  })

  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1])
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.3, 1])

  return (
    <motion.section
      ref={ref}
      className="py-32 px-6 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* About Me */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-24"
        >
          <h2 className="font-vidaloka text-5xl md:text-6xl font-bold mb-8">
            About <span className="text-accent">Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div
              style={{ scale: scaleProgress, opacity: opacityProgress }}
              className="space-y-6"
            >
              <p className="text-foreground/80 font-open-sans leading-relaxed text-lg">
                I&apos;m a passionate Software Engineering student at the <span className="text-accent font-semibold">University of Karachi</span>, Department of UBIT. My journey combines technical excellence with real-world business experience, allowing me to understand both the engineering and entrepreneurial sides of innovation.
              </p>

              <p className="text-foreground/80 font-open-sans leading-relaxed text-lg">
                Currently in my third year, I balance my studies with practical work experience and business operations management. My philosophy is simple: build smart, scale fast, and always deliver value.
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                {['Flutter', 'React', 'Business Strategy', 'POS Systems', 'Inventory Mgmt', 'Team Leadership'].map((skill, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="px-4 py-2 rounded-full bg-accent/20 text-accent font-open-sans text-sm border border-accent/40"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, margin: '-100px' }}
              className="space-y-8"
            >
              <div className="relative pl-8 border-l-2 border-accent/30">
                <motion.div
                  className="absolute -left-[13px] top-0 w-6 h-6 rounded-full bg-accent border-4 border-background"
                  whileInView={{ scale: [0.8, 1.2, 1] }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                />
                <div>
                  <h3 className="font-bruno-ace text-xl text-accent mb-1">Present</h3>
                  <p className="font-open-sans text-foreground font-semibold">Retail Business Operations Manager</p>
                  <p className="text-foreground/60 text-sm mt-1">Family-owned enterprise leadership</p>
                </div>
              </div>

              <div className="relative pl-8 border-l-2 border-accent/30">
                <motion.div
                  className="absolute -left-[13px] top-0 w-6 h-6 rounded-full bg-accent border-4 border-background"
                  whileInView={{ scale: [0.8, 1.2, 1] }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                />
                <div>
                  <h3 className="font-bruno-ace text-xl text-accent mb-1">2024</h3>
                  <p className="font-open-sans text-foreground font-semibold">Flutter Mobile Development Intern</p>
                  <p className="text-foreground/60 text-sm mt-1">TheVenture - Professional development experience</p>
                </div>
              </div>

              <div className="relative pl-8 border-l-2 border-accent/30">
                <motion.div
                  className="absolute -left-[13px] top-0 w-6 h-6 rounded-full bg-accent border-4 border-background"
                  whileInView={{ scale: [0.8, 1.2, 1] }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                />
                <div>
                  <h3 className="font-bruno-ace text-xl text-accent mb-1">2022</h3>
                  <p className="font-open-sans text-foreground font-semibold">Software Engineering Student</p>
                  <p className="text-foreground/60 text-sm mt-1">University of Karachi, UBIT Department</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Professional Journey Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h3 className="font-vidaloka text-4xl md:text-5xl font-bold mb-12">
            Professional <span className="text-accent">Highlights</span>
          </h3>

          <div className="space-y-6">
            {[
              {
                title: 'Industry Best Practices Learning',
                description: 'During my Flutter internship at TheVenture, I absorbed industry best practices by observing high-performing teams and engaging in daily mentorship discussions during my commute.',
              },
              {
                title: 'Loss Prevention Excellence',
                description: 'Implemented a rigorous zero-tolerance loss prevention protocol at my retail enterprise, maintaining perfect inventory integrity and operational standards.',
              },
              {
                title: 'End-to-End Business Launch',
                description: 'Successfully executed a comprehensive boutique launch, managing everything from strategic inventory procurement to bespoke interior design execution.',
              },
              {
                title: 'Strategic Network Building',
                description: 'Cultivated high-value professional networks by hosting exclusive networking events and community engagements, expanding market reach and opportunities.',
              },
              {
                title: 'Integrated POS Ecosystem',
                description: 'Architected and deployed a robust, integrated Point of Sale system to streamline transactions and enhance operational efficiency.',
              },
              {
                title: 'Business Strategy Consulting',
                description: 'Provided high-level business roadmaps to key stakeholders, resulting in significant market success and scalable growth initiatives.',
              },
            ].map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true, margin: '-100px' }}
                whileHover={{ x: 10 }}
                className="p-6 rounded-lg bg-card/40 border border-border/50 hover:border-accent/50 transition-all cursor-pointer group"
              >
                <motion.h4
                  className="font-bruno-ace text-xl text-accent mb-2"
                >
                  {`0${index + 1}`}
                </motion.h4>
                <h4 className="font-bruno-ace text-lg text-foreground mb-2 group-hover:text-accent transition-colors">
                  {highlight.title}
                </h4>
                <p className="text-foreground/70 font-open-sans text-sm leading-relaxed">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
