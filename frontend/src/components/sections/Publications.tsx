'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiFileText, FiExternalLink, FiDownload, FiChevronDown, FiUsers, FiCalendar, FiTag, FiCode } from 'react-icons/fi';
import { SiGooglescholar, SiResearchgate } from 'react-icons/si';
import { publications, personalInfo } from '@/data';

const Publications = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [expandedPub, setExpandedPub] = useState<number | null>(null);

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

  const toggleExpanded = (id: number) => {
    setExpandedPub(expandedPub === id ? null : id);
  };

  return (
    <section id="publications" className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="section-header text-center">
            <span className="badge mb-4">Research Output</span>
            <h2 className="section-title">
              Academic <span className="text-gradient">Publications</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Peer-reviewed research contributions to the scientific community
            </p>
          </motion.div>

          {/* Academic profiles */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            <a
              href={personalInfo.socialLinks.googleScholar}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-accent-500/50 hover:bg-accent-500/5 transition-all duration-200"
            >
              <SiGooglescholar className="w-5 h-5 text-blue-400" />
              Google Scholar
            </a>
            <a
              href={personalInfo.socialLinks.researchGate}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-accent-500/50 hover:bg-accent-500/5 transition-all duration-200"
            >
              <SiResearchgate className="w-5 h-5 text-teal-400" />
              ResearchGate
            </a>
          </motion.div>

          {/* Publications list */}
          <div className="max-w-4xl mx-auto space-y-6">
            {publications.map((pub, index) => (
              <motion.div
                key={pub.id}
                variants={itemVariants}
                className="group"
              >
                <div
                  className={`
                    card cursor-pointer transition-all duration-300
                    ${expandedPub === pub.id ? 'border-accent-500/50' : ''}
                  `}
                  onClick={() => toggleExpanded(pub.id)}
                >
                  {/* Publication header */}
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className="hidden sm:flex w-12 h-12 rounded-xl bg-accent-500/10 items-center justify-center flex-shrink-0">
                      <FiFileText className="w-6 h-6 text-accent-400" />
                    </div>

                    {/* Main content */}
                    <div className="flex-1 min-w-0">
                      {/* Type badge */}
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`
                            px-2 py-0.5 rounded text-xs font-medium uppercase tracking-wider
                            ${pub.type === 'journal' ? 'bg-purple-500/20 text-purple-400' : 'bg-teal-500/20 text-teal-400'}
                          `}
                        >
                          {pub.type}
                        </span>
                        <span
                          className={`
                            px-2 py-0.5 rounded text-xs font-medium
                            ${
                              pub.status === 'Published'
                                ? 'bg-green-500/20 text-green-400'
                                : 'bg-yellow-500/20 text-yellow-400'
                            }
                          `}
                        >
                          {pub.status}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-semibold text-white group-hover:text-accent-400 transition-colors mb-2 pr-8">
                        {pub.title}
                      </h3>

                      {/* Authors */}
                      <p className="text-gray-400 text-sm mb-2">
                        {pub.authors.map((author, i) => (
                          <span key={author}>
                            {author === 'Your Name' ? (
                              <span className="text-accent-400 font-medium">{author}</span>
                            ) : (
                              author
                            )}
                            {i < pub.authors.length - 1 && ', '}
                          </span>
                        ))}
                      </p>

                      {/* Journal/Conference */}
                      <p className="text-gray-500 text-sm flex items-center gap-2">
                        <span className="font-medium">{pub.journal}</span>
                        <span>•</span>
                        <span>{pub.year}</span>
                      </p>
                    </div>

                    {/* Expand indicator */}
                    <motion.div
                      animate={{ rotate: expandedPub === pub.id ? 180 : 0 }}
                      className="text-gray-500"
                    >
                      <FiChevronDown className="w-5 h-5" />
                    </motion.div>
                  </div>

                  {/* Expanded content */}
                  <AnimatePresence>
                    {expandedPub === pub.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 mt-6 border-t border-white/10">
                          {/* Abstract */}
                          <div className="mb-6">
                            <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-2">
                              Abstract
                            </h4>
                            <p className="text-gray-400 text-sm leading-relaxed">
                              {pub.abstract}
                            </p>
                          </div>

                          {/* Keywords */}
                          <div className="mb-6">
                            <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                              <FiTag className="w-4 h-4" />
                              Keywords
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {pub.keywords.map((keyword) => (
                                <span
                                  key={keyword}
                                  className="px-3 py-1 rounded-full text-xs bg-white/5 text-gray-400 border border-white/10"
                                >
                                  {keyword}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Links */}
                          <div className="flex flex-wrap gap-3">
                            {pub.links.pdf && (
                              <a
                                href={pub.links.pdf}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-500/10 text-accent-400 hover:bg-accent-500/20 transition-colors text-sm"
                              >
                                <FiDownload className="w-4 h-4" />
                                PDF
                              </a>
                            )}
                            {pub.doi && (
                              <a
                                href={`https://doi.org/${pub.doi}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 transition-colors text-sm"
                              >
                                <FiExternalLink className="w-4 h-4" />
                                DOI
                              </a>
                            )}
                            {pub.links.code && (
                              <a
                                href={pub.links.code}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 transition-colors text-sm"
                              >
                                <FiCode className="w-4 h-4" />
                                Code
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
          >
            {[
              { label: 'Publications', value: publications.length },
              { label: 'Journal Papers', value: publications.filter((p) => p.type === 'journal').length },
              { label: 'Conferences', value: publications.filter((p) => p.type === 'conference').length },
              { label: 'In Preparation', value: publications.filter((p) => p.status === 'Under Preparation').length },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-accent-400 mb-1">{stat.value}</p>
                <p className="text-gray-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Publications;
