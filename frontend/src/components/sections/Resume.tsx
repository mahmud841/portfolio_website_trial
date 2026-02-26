'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiDownload, FiBriefcase, FiBookOpen, FiAward, FiMapPin } from 'react-icons/fi';
import { timeline, personalInfo } from '@/data';

const Resume = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const workExperience = timeline.filter((item) => item.type === 'work');
  const education = timeline.filter((item) => item.type === 'education');

  return (
    <section id="resume" className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="section-header text-center">
            <span className="badge mb-4">Career Journey</span>
            <h2 className="section-title">
              Experience & <span className="text-gradient">Education</span>
            </h2>
            <p className="section-subtitle mx-auto">
              My professional and academic background
            </p>
          </motion.div>

          {/* Download CV button */}
          <motion.div variants={itemVariants} className="flex justify-center mb-16">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group"
            >
              <FiDownload className="w-5 h-5 group-hover:animate-bounce" />
              Download Full Resume
            </a>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Work Experience */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center">
                  <FiBriefcase className="w-5 h-5 text-accent-400" />
                </div>
                Work Experience
              </h3>

              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-500 via-teal-500 to-accent-500/20" />

                <div className="space-y-8">
                  {workExperience.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      className="relative pl-12"
                    >
                      {/* Timeline dot */}
                      <div className="absolute left-0 w-10 h-10 rounded-full bg-navy-900 border-2 border-accent-500 flex items-center justify-center z-10">
                        {item.current ? (
                          <span className="w-3 h-3 bg-accent-500 rounded-full animate-pulse" />
                        ) : (
                          <span className="w-3 h-3 bg-accent-500/50 rounded-full" />
                        )}
                      </div>

                      <div className="card hover:border-accent-500/30 transition-colors">
                        {/* Current badge */}
                        {item.current && (
                          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400 mb-3">
                            Current
                          </span>
                        )}

                        <h4 className="text-lg font-semibold text-white mb-1">
                          {item.title}
                        </h4>
                        <p className="text-accent-400 font-medium mb-2">
                          {item.organization}
                        </p>
                        <div className="flex items-center gap-4 text-gray-500 text-sm mb-3">
                          <span className="flex items-center gap-1">
                            <FiMapPin className="w-4 h-4" />
                            {item.location}
                          </span>
                          <span>{item.date}</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Education */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center">
                  <FiBookOpen className="w-5 h-5 text-teal-400" />
                </div>
                Education
              </h3>

              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500 via-accent-500 to-teal-500/20" />

                <div className="space-y-8">
                  {education.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                      className="relative pl-12"
                    >
                      {/* Timeline dot */}
                      <div className="absolute left-0 w-10 h-10 rounded-full bg-navy-900 border-2 border-teal-500 flex items-center justify-center z-10">
                        <FiAward className="w-4 h-4 text-teal-400" />
                      </div>

                      <div className="card hover:border-teal-500/30 transition-colors">
                        <h4 className="text-lg font-semibold text-white mb-1">
                          {item.title}
                        </h4>
                        <p className="text-teal-400 font-medium mb-2">
                          {item.organization}
                        </p>
                        <div className="flex items-center gap-4 text-gray-500 text-sm mb-3">
                          <span className="flex items-center gap-1">
                            <FiMapPin className="w-4 h-4" />
                            {item.location}
                          </span>
                          <span>{item.date}</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Future - PhD Goal */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="mt-8 relative pl-12"
              >
                {/* Dashed line continuation */}
                <div className="absolute left-[19px] top-0 h-12 w-0.5 border-l-2 border-dashed border-accent-500/30" />

                <div className="card bg-gradient-to-br from-accent-500/5 to-teal-500/5 border-dashed border-accent-500/30">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent-500/20 text-accent-400">
                      Goal
                    </span>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-1">
                    PhD in Aerospace / Mechanical Engineering
                  </h4>
                  <p className="text-accent-400 font-medium mb-2">
                    US Universities
                  </p>
                  <p className="text-gray-400 text-sm">
                    Fall 2026 • Researching and applying to top programs
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Skills summary */}
          <motion.div
            variants={itemVariants}
            className="mt-16 grid md:grid-cols-3 gap-6"
          >
            {[
              { label: 'Years of Research', value: '2+', icon: FiBriefcase },
              { label: 'Projects Completed', value: '15+', icon: FiAward },
              { label: 'Publications', value: '2+', icon: FiBookOpen },
            ].map((stat) => (
              <div key={stat.label} className="card text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent-500/10 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-accent-400" />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-gray-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
