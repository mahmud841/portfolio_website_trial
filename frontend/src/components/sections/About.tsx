'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiMail, FiBookOpen, FiTarget } from 'react-icons/fi';
import { HiOutlineAcademicCap } from 'react-icons/hi';
import { personalInfo } from '@/data';

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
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

  return (
    <section id="about" className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="section-header text-center">
            <span className="badge mb-4">About Me</span>
            <h2 className="section-title">
              Passionate about <span className="text-gradient">Research</span> & Innovation
            </h2>
            <p className="section-subtitle mx-auto">
              A dedicated researcher bridging computational methods with real-world engineering challenges
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Main bio content */}
            <motion.div variants={itemVariants} className="lg:col-span-3 space-y-6">
              <div className="card">
                <p className="text-gray-300 leading-relaxed text-lg">
                  {personalInfo.bio}
                </p>
              </div>

              {/* Info cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                <motion.div
                  variants={itemVariants}
                  className="card flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center flex-shrink-0">
                    <HiOutlineAcademicCap className="w-6 h-6 text-accent-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Education</h3>
                    <p className="text-gray-400 text-sm">B.Sc. Mechanical Engineering</p>
                    <p className="text-accent-400 text-sm">{personalInfo.university}</p>
                  </div>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="card flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center flex-shrink-0">
                    <FiBookOpen className="w-6 h-6 text-teal-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Current Position</h3>
                    <p className="text-gray-400 text-sm">Research Assistant</p>
                    <p className="text-teal-400 text-sm">{personalInfo.department}</p>
                  </div>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="card flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                    <FiMapPin className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Location</h3>
                    <p className="text-gray-400 text-sm">{personalInfo.location}</p>
                    <p className="text-purple-400 text-sm">Open to US relocation</p>
                  </div>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="card flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                    <FiTarget className="w-6 h-6 text-orange-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Goal</h3>
                    <p className="text-gray-400 text-sm">PhD in Aerospace/ME</p>
                    <p className="text-orange-400 text-sm">Fall 2026, US Universities</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Research interests sidebar */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <div className="card sticky top-24">
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                  <FiTarget className="w-5 h-5 text-accent-400" />
                  Research Interests
                </h3>
                <div className="space-y-3">
                  {personalInfo.researchInterests.map((interest, index) => (
                    <motion.div
                      key={interest}
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                      className="group"
                    >
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:border-accent-500/30 hover:bg-accent-500/5 transition-all duration-200">
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-accent-500 to-teal-500" />
                        <span className="text-gray-300 group-hover:text-white transition-colors">
                          {interest}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Quick contact */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex items-center gap-3 text-gray-400 hover:text-accent-400 transition-colors group"
                  >
                    <FiMail className="w-5 h-5" />
                    <span className="text-sm group-hover:underline underline-offset-4">
                      {personalInfo.email}
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
