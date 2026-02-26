'use client';

import { forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLMotionProps<'div'> {
  variant?: 'default' | 'interactive' | 'glass' | 'gradient';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, variant = 'default', padding = 'md', className, ...props }, ref) => {
    const baseStyles =
      'rounded-2xl border transition-all duration-300';

    const variants = {
      default:
        'bg-navy-900/50 backdrop-blur-sm border-white/5 hover:border-accent-500/30',
      interactive:
        'bg-navy-900/50 backdrop-blur-sm border-white/5 hover:border-accent-500/30 hover:shadow-glow cursor-pointer hover:-translate-y-1',
      glass:
        'bg-white/5 backdrop-blur-xl border-white/10 hover:border-white/20',
      gradient:
        'bg-gradient-to-br from-navy-900/80 to-navy-800/50 backdrop-blur-sm border-white/5 hover:border-accent-500/30',
    };

    const paddings = {
      none: '',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    };

    return (
      <motion.div
        ref={ref}
        className={cn(baseStyles, variants[variant], paddings[padding], className)}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';

export default Card;
