'use client';

import { motion } from 'framer-motion';
import { useScrollDirection } from '@/hooks';

const Navigation = () => {
  const scrollDirection = useScrollDirection();

  const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

  const handleNavClick = (item: string) => {
    const element = document.getElementById(item.toLowerCase());
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 glass-effect transition-transform duration-300 ${scrollDirection === 'down' ? '-translate-y-full' : 'translate-y-0'
        }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl font-bold gradient-text cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Portfolio
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.button
                key={item}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                onClick={() => handleNavClick(item)}
                className="text-text-secondary hover:text-white transition-colors duration-200 capitalize text-sm font-medium"
              >
                {item}
              </motion.button>
            ))}
          </div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="btn-primary text-sm"
            onClick={() => handleNavClick('Contact')}
          >
            Get In Touch
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;