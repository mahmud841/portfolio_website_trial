'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiCpu, FiGlobe, FiArrowRight } from 'react-icons/fi';
import { HiOutlineBeaker } from 'react-icons/hi';
import { BsRobot } from 'react-icons/bs';
import { services } from '@/data';

const serviceIcons: { [key: string]: React.ReactNode } = {
  simulation: <HiOutlineBeaker className="w-8 h-8" />,
  web: <FiGlobe className="w-8 h-8" />,
  ai: <BsRobot className="w-8 h-8" />,
  hardware: <FiCpu className="w-8 h-8" />,
};

const Services = () => {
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
    <section id="services" className="section bg-navy-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="section-header text-center">
            <span className="badge mb-4">What I Offer</span>
            <h2 className="section-title">
              Professional <span className="text-gradient">Services</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Leveraging research expertise and technical skills to deliver impactful solutions
            </p>
          </motion.div>

          {/* Services grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                className="group"
              >
                <div className="card-interactive h-full relative overflow-hidden">
                  {/* Background gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-500/0 to-teal-500/0 group-hover:from-accent-500/5 group-hover:to-teal-500/5 transition-all duration-500" />

                  <div className="relative z-10 p-8">
                    {/* Service icon */}
                    <div className="relative mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-500/20 to-teal-500/20 flex items-center justify-center text-accent-400 group-hover:scale-110 transition-transform duration-300">
                        {serviceIcons[service.icon]}
                      </div>
                      <div className="absolute -inset-4 rounded-3xl bg-accent-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Service info */}
                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-accent-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features list */}
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -10 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.5 + index * 0.1 + featureIndex * 0.05 }}
                          className="flex items-center gap-3 text-sm text-gray-300"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-accent-500 to-teal-500" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>

                    {/* Learn more link */}
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-accent-400 text-sm font-medium group/link"
                    >
                      <span className="group-hover/link:underline underline-offset-4">
                        Discuss Your Project
                      </span>
                      <FiArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>

                  {/* Decorative corner gradient */}
                  <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br from-accent-500/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA section */}
          <motion.div
            variants={itemVariants}
            className="mt-16 text-center"
          >
            <div className="card max-w-2xl mx-auto p-8 text-center">
              <h3 className="text-2xl font-semibold text-white mb-4">
                Have a project in mind?
              </h3>
              <p className="text-gray-400 mb-6">
                Let's collaborate to bring your ideas to life. I'm always open to discussing
                new projects and research opportunities.
              </p>
              <a href="#contact" className="btn-primary">
                Start a Conversation
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
