'use client'

import { motion } from 'framer-motion'
import { useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function SkillsSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  })

  const skillsData = [
    {
      category: 'Development',
      skills: [
        { name: 'Flutter', level: 85 },
        { name: 'React & Next.js', level: 80 },
        { name: 'TypeScript', level: 82 },
        { name: 'Full Stack', level: 78 },
      ],
    },
    {
      category: 'Business',
      skills: [
        { name: 'Operations Management', level: 90 },
        { name: 'Strategic Planning', level: 88 },
        { name: 'Loss Prevention', level: 92 },
        { name: 'Team Leadership', level: 85 },
      ],
    },
    {
      category: 'Systems',
      skills: [
        { name: 'POS Systems', level: 88 },
        { name: 'Inventory Management', level: 89 },
        { name: 'System Architecture', level: 84 },
        { name: 'Business Solutions', level: 86 },
      ],
    },
  ]

  return (
    <motion.section
      ref={ref}
      id="skills"
      className="py-32 px-6 relative overflow-hidden"
    >
      {/* Background animation */}
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-20 text-center"
        >
          <h2 className="font-vidaloka text-5xl md:text-6xl font-bold mb-4">
            My <span className="text-accent">Skills</span> & <span className="text-accent">Expertise</span>
          </h2>
          <p className="text-foreground/60 font-open-sans text-lg">
            A comprehensive skill set spanning technology, business operations, and strategic innovation
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-10 mb-24">
          {skillsData.map((skillGroup, groupIndex) => (
            <motion.div
              key={groupIndex}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: groupIndex * 0.2, duration: 0.8 }}
              viewport={{ once: true, margin: '-100px' }}
              className="p-8 rounded-xl bg-card/40 border border-border/50 hover:border-accent/50 transition-all"
            >
              <h3 className="font-bruno-ace text-2xl text-accent mb-8 text-center">
                {skillGroup.category}
              </h3>

              <div className="space-y-6">
                {skillGroup.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: groupIndex * 0.2 + skillIndex * 0.1, duration: 0.6 }}
                    viewport={{ once: true, margin: '-100px' }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-open-sans text-foreground text-sm font-medium">
                        {skill.name}
                      </span>
                      <span className="text-accent font-bruno-ace text-sm">
                        {skill.level}%
                      </span>
                    </div>

                    <motion.div className="h-2 bg-card rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-accent to-accent/50 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ delay: 0.3 + skillIndex * 0.1, duration: 0.8, ease: 'easeOut' }}
                        viewport={{ once: true, margin: '-100px' }}
                      />
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Business Operations Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, margin: '-100px' }}
          className="bg-gradient-to-r from-card/60 to-card/30 border border-accent/30 rounded-2xl p-10 md:p-16"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <h3 className="font-vidaloka text-4xl font-bold mb-6">
                <span className="text-accent">Business Operations</span> Excellence
              </h3>

              <div className="space-y-4">
                {[
                  'Zero-Tolerance Loss Prevention Protocol',
                  'Complete Boutique Launch Management',
                  'Strategic Inventory Procurement',
                  'High-Value Network Cultivation',
                  'Integrated POS Ecosystem Deployment',
                  'Strategic Business Roadmapping',
                ].map((point, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true, margin: '-100px' }}
                    className="flex items-start gap-3"
                  >
                    <motion.div
                      className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0"
                      whileInView={{ scale: [0, 1.2, 1] }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                      viewport={{ once: true, margin: '-100px' }}
                    />
                    <p className="text-foreground/80 font-open-sans">{point}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true, margin: '-100px' }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { number: '100%', label: 'Inventory Accuracy' },
                { number: '50+', label: 'Events Hosted' },
                { number: '∞', label: 'Growth Potential' },
                { number: '24/7', label: 'Operations' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, borderColor: '#ff8c42' }}
                  className="p-6 rounded-lg bg-background border border-border/50 text-center group"
                >
                  <motion.p
                    className="font-bruno-ace text-3xl text-accent mb-2"
                    whileInView={{ scale: [0.8, 1.1, 1] }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                    viewport={{ once: true, margin: '-100px' }}
                  >
                    {stat.number}
                  </motion.p>
                  <p className="text-foreground/60 font-open-sans text-xs group-hover:text-accent transition-colors">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
