'use client';

import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiArrowUp } from 'react-icons/fi';
import { SiGooglescholar, SiResearchgate } from 'react-icons/si';
import { personalInfo, navItems } from '@/data';

const socialLinks = [
  { name: 'GitHub', icon: FiGithub, href: personalInfo.socialLinks.github },
  { name: 'LinkedIn', icon: FiLinkedin, href: personalInfo.socialLinks.linkedin },
  { name: 'Google Scholar', icon: SiGooglescholar, href: personalInfo.socialLinks.googleScholar },
  { name: 'ResearchGate', icon: SiResearchgate, href: personalInfo.socialLinks.researchGate },
  { name: 'Twitter', icon: FiTwitter, href: personalInfo.socialLinks.twitter },
  { name: 'Email', icon: FiMail, href: personalInfo.socialLinks.email },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-navy-950 border-t border-white/5">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-accent-600/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <motion.a
              href="#home"
              className="inline-flex items-center gap-3 mb-6 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-teal-500 flex items-center justify-center">
                <span className="text-white font-bold text-xl font-display">
                  {personalInfo.firstName[0]}
                </span>
              </div>
              <div>
                <p className="font-semibold text-white text-lg">{personalInfo.name}</p>
                <p className="text-sm text-gray-500">{personalInfo.title}</p>
              </div>
            </motion.a>
            <p className="text-gray-400 max-w-md mb-6 leading-relaxed">
              {personalInfo.shortBio}
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent-400 hover:border-accent-500/50 hover:bg-accent-500/10 transition-all duration-200"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={link.name}
                >
                  <link.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {navItems.slice(0, 5).map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-accent-400 transition-colors duration-200 text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More links */}
          <div>
            <h3 className="text-white font-semibold mb-4">More</h3>
            <ul className="space-y-3">
              {navItems.slice(5).map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-accent-400 transition-colors duration-200 text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-accent-400 transition-colors duration-200 text-sm"
                >
                  Resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-gray-600 text-sm">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>

      {/* Scroll to top button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-accent-600 text-white flex items-center justify-center shadow-lg shadow-accent-600/25 hover:bg-accent-500 transition-colors z-40"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        aria-label="Scroll to top"
      >
        <FiArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
};

export default Footer;
