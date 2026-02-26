'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink, FiFolder, FiArrowRight } from 'react-icons/fi';
import { projects } from '@/data';

const categories = ['All', 'Research', 'Machine Learning', 'Hardware', 'Web'];

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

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

  return (
    <section id="projects" className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="section-header text-center">
            <span className="badge mb-4">Portfolio</span>
            <h2 className="section-title">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="section-subtitle mx-auto">
              A selection of my research and development work across various domains
            </p>
          </motion.div>

          {/* Category filter */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`
                  px-5 py-2 rounded-full text-sm font-medium transition-all duration-300
                  ${
                    activeFilter === category
                      ? 'bg-accent-500 text-white shadow-lg shadow-accent-500/25'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                  }
                `}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Projects grid */}
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className={`group relative ${project.featured ? 'md:col-span-2 lg:col-span-1' : ''}`}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  <div className="card-interactive h-full flex flex-col overflow-hidden">
                    {/* Project image placeholder */}
                    <div className="relative h-48 bg-gradient-to-br from-navy-800 to-navy-900 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-accent-500/20 to-teal-500/10" />
                      
                      {/* Animated grid pattern */}
                      <div className="absolute inset-0 opacity-20">
                        {[...Array(12)].map((_, i) => (
                          <div
                            key={i}
                            className="absolute h-px w-full bg-gradient-to-r from-transparent via-accent-500/50 to-transparent"
                            style={{ top: `${(i + 1) * 8}%` }}
                          />
                        ))}
                      </div>

                      {/* Project icon */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          animate={{
                            scale: hoveredProject === project.id ? 1.1 : 1,
                            rotate: hoveredProject === project.id ? 5 : 0,
                          }}
                          className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center"
                        >
                          <FiFolder className="w-10 h-10 text-accent-400" />
                        </motion.div>
                      </div>

                      {/* Status badge */}
                      <div className="absolute top-4 left-4">
                        <span
                          className={`
                            px-3 py-1 rounded-full text-xs font-medium
                            ${
                              project.status === 'Completed'
                                ? 'bg-green-500/20 text-green-400'
                                : project.status === 'In Progress'
                                ? 'bg-yellow-500/20 text-yellow-400'
                                : 'bg-blue-500/20 text-blue-400'
                            }
                          `}
                        >
                          {project.status}
                        </span>
                      </div>

                      {/* Category badge */}
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-gray-300">
                          {project.category}
                        </span>
                      </div>

                      {/* Hover overlay with links */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                        className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm flex items-center justify-center gap-4"
                      >
                        {project.links.github && (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent-500 transition-colors"
                          >
                            <FiGithub className="w-5 h-5" />
                          </a>
                        )}
                        {project.links.live && (
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent-500 transition-colors"
                          >
                            <FiExternalLink className="w-5 h-5" />
                          </a>
                        )}
                      </motion.div>
                    </div>

                    {/* Project info */}
                    <div className="flex-1 p-6 flex flex-col">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-semibold text-white group-hover:text-accent-400 transition-colors line-clamp-2">
                          {project.title}
                        </h3>
                        {project.featured && (
                          <span className="ml-2 px-2 py-1 rounded text-xs bg-accent-500/20 text-accent-400">
                            Featured
                          </span>
                        )}
                      </div>
                      
                      <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-1">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 rounded text-xs bg-white/5 text-gray-400"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-2 py-1 rounded text-xs bg-white/5 text-gray-400">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Date */}
                      <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-white/5">
                        <span>{project.date}</span>
                        <motion.span
                          animate={{ x: hoveredProject === project.id ? 5 : 0 }}
                          className="flex items-center gap-1 text-accent-400"
                        >
                          View Details <FiArrowRight className="w-4 h-4" />
                        </motion.span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* View all projects link */}
          <motion.div variants={itemVariants} className="text-center mt-12">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300 font-medium transition-colors group"
            >
              View All Projects
              <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
