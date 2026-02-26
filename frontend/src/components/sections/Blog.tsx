'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiClock, FiArrowRight, FiCalendar } from 'react-icons/fi';
import { blogPosts } from '@/data';
import { formatDate } from '@/lib/utils';

const Blog = () => {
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

  const featuredPosts = blogPosts.filter((post) => post.featured);
  const recentPosts = blogPosts.filter((post) => !post.featured);

  return (
    <section id="blog" className="section bg-navy-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="section-header text-center">
            <span className="badge mb-4">Knowledge Sharing</span>
            <h2 className="section-title">
              Latest <span className="text-gradient">Blog Posts</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Technical insights, tutorials, and research updates
            </p>
          </motion.div>

          {/* Featured posts */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {featuredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                variants={itemVariants}
                className="group"
              >
                <a href={`/blog/${post.slug}`} className="block">
                  <div className="card-interactive h-full overflow-hidden">
                    {/* Post image */}
                    <div className="relative h-56 bg-gradient-to-br from-navy-800 to-navy-900 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-accent-500/20 to-teal-500/10" />
                      
                      {/* Decorative elements */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-32 h-32 rounded-full border border-accent-500/20 flex items-center justify-center">
                          <div className="w-20 h-20 rounded-full border border-accent-500/30 flex items-center justify-center">
                            <div className="w-10 h-10 rounded-full bg-accent-500/20" />
                          </div>
                        </div>
                      </div>

                      {/* Featured badge */}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent-500/20 text-accent-400 backdrop-blur-sm">
                          Featured
                        </span>
                      </div>

                      {/* Gradient overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Post content */}
                    <div className="p-6">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 rounded text-xs bg-white/5 text-gray-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-accent-400 transition-colors">
                        {post.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>

                      {/* Meta info */}
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <FiCalendar className="w-4 h-4" />
                            {formatDate(post.date)}
                          </span>
                          <span className="flex items-center gap-1">
                            <FiClock className="w-4 h-4" />
                            {post.readTime}
                          </span>
                        </div>
                        <motion.span
                          className="flex items-center gap-1 text-accent-400"
                          whileHover={{ x: 5 }}
                        >
                          Read more <FiArrowRight className="w-4 h-4" />
                        </motion.span>
                      </div>
                    </div>
                  </div>
                </a>
              </motion.article>
            ))}
          </div>

          {/* Recent posts grid */}
          {recentPosts.length > 0 && (
            <>
              <motion.h3
                variants={itemVariants}
                className="text-xl font-semibold text-white mb-6"
              >
                More Posts
              </motion.h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recentPosts.map((post) => (
                  <motion.article
                    key={post.id}
                    variants={itemVariants}
                    className="group"
                  >
                    <a href={`/blog/${post.slug}`} className="block">
                      <div className="card-interactive">
                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {post.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 rounded text-xs bg-white/5 text-gray-400"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-accent-400 transition-colors line-clamp-2">
                          {post.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>

                        {/* Meta */}
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{formatDate(post.date)}</span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </a>
                  </motion.article>
                ))}
              </div>
            </>
          )}

          {/* View all link */}
          <motion.div variants={itemVariants} className="text-center mt-12">
            <a
              href="/blog"
              className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300 font-medium transition-colors group"
            >
              View All Posts
              <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
