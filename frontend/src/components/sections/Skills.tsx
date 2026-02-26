'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiCpu, FiGlobe, FiDatabase } from 'react-icons/fi';
import { HiOutlineBeaker } from 'react-icons/hi';
import { skillCategories } from '@/data';

const categoryIcons: { [key: string]: React.ReactNode } = {
  research: <HiOutlineBeaker className="w-6 h-6" />,
  code: <FiCode className="w-6 h-6" />,
  web: <FiGlobe className="w-6 h-6" />,
  hardware: <FiCpu className="w-6 h-6" />,
};

const Skills = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].id);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const activeSkills = skillCategories.find((cat) => cat.id === activeCategory)?.skills || [];

  return (
    <section id="skills" className="section bg-navy-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="section-header text-center">
            <span className="badge mb-4">Skills & Expertise</span>
            <h2 className="section-title">
              Technical <span className="text-gradient">Proficiencies</span>
            </h2>
            <p className="section-subtitle mx-auto">
              A diverse skill set spanning research, development, and engineering
            </p>
          </motion.div>

          {/* Category tabs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {skillCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`
                  relative flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm
                  transition-all duration-300
                  ${
                    activeCategory === category.id
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white bg-white/5 hover:bg-white/10'
                  }
                `}
              >
                {activeCategory === category.id && (
                  <motion.div
                    layoutId="activeSkillTab"
                    className="absolute inset-0 bg-gradient-to-r from-accent-600 to-accent-500 rounded-xl"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{categoryIcons[category.icon]}</span>
                <span className="relative z-10">{category.title}</span>
              </button>
            ))}
          </motion.div>

          {/* Skills display */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Skill bars */}
            <motion.div variants={itemVariants} className="space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  {activeSkills.map((skill, index) => (
                    <div key={skill.name} className="card">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-medium text-white">{skill.name}</span>
                        <span className="text-accent-400 text-sm font-semibold">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="skill-bar">
                        <motion.div
                          className="skill-bar-fill"
                          initial={{ width: 0 }}
                          animate={{ width: inView ? `${skill.level}%` : 0 }}
                          transition={{
                            duration: 1,
                            delay: index * 0.1,
                            ease: 'easeOut',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Visual representation */}
            <motion.div variants={itemVariants} className="hidden lg:block">
              <div className="card h-full flex flex-col items-center justify-center relative overflow-hidden">
                {/* Animated background */}
                <div className="absolute inset-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 via-transparent to-teal-500/10" />
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-accent-400/30 rounded-full"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{
                        duration: 2 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                      }}
                    />
                  ))}
                </div>

                <div className="relative z-10 text-center">
                  <div className="w-32 h-32 mx-auto mb-6 relative">
                    {/* Circular progress indicator */}
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-navy-800"
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="url(#skillGradient)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={283}
                        initial={{ strokeDashoffset: 283 }}
                        animate={{
                          strokeDashoffset: inView
                            ? 283 - (283 * (activeSkills.reduce((a, b) => a + b.level, 0) / activeSkills.length)) / 100
                            : 283,
                        }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                      />
                      <defs>
                        <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#14b8a6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <span className="text-3xl font-bold text-white">
                          {Math.round(activeSkills.reduce((a, b) => a + b.level, 0) / activeSkills.length)}%
                        </span>
                        <p className="text-xs text-gray-400">Average</p>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-2">
                    {skillCategories.find((c) => c.id === activeCategory)?.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {activeSkills.length} skills in this category
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Tech stack icons */}
          <motion.div variants={itemVariants} className="mt-16">
            <p className="text-center text-gray-500 text-sm mb-6 uppercase tracking-wider">
              Technologies I work with
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['Python', 'React', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB', 'TensorFlow', 'MATLAB', 'ANSYS', 'ESP32'].map((tech, index) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.8 + index * 0.05 }}
                  whileHover={{ scale: 1.1, y: -4 }}
                  className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-sm hover:text-white hover:border-accent-500/30 hover:bg-accent-500/5 transition-all duration-200 cursor-default"
                >
                  {tech}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
