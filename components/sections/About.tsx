'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { fadeInUpVariants, scaleInVariants } from '@/lib/animations';
import { theme } from '@/lib/theme';

const About = () => {
  const [activeTab, setActiveTab] = useState('story');

  const tabs = [
    { id: 'story', label: 'My Story' },
    { id: 'approach', label: 'My Approach' },
    { id: 'goals', label: 'Future Goals' },
  ];

  const content = {
    story: [
      'I\'m Roshan Sharma, a highly motivated Full-Stack & Mobile App Developer from Bhubaneswar, Odisha.',
      'My journey in tech began with a fascination for building scalable applications that solve real-world problems.',
      'I\'ve specialized in the MERN stack and React Native, delivering production-ready solutions for e-commerce platforms and cross-platform mobile applications.',
    ],
    approach: [
      'I focus on delivering clean, production-ready code with performance-optimized architecture.',
      'My problem-solving mindset drives me to create seamless user experiences with secure payment integrations.',
      'I believe in fast learning and adapting to new technologies while maintaining code quality and best practices.',
    ],
    goals: [
      'I aim to work on challenging freelance projects that push my technical boundaries.',
      'Seeking internship opportunities to contribute to innovative development teams.',
      'Long-term, I aspire to become a technical lead architecting large-scale applications for global impact.',
    ],
  };

  return (
    <section id="about" className="section-padding" style={{ backgroundColor: theme.colors.surface }}>
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUpVariants}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            About Me
          </h2>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: theme.colors.textSecondary }}>
            Get to know the person behind the code
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUpVariants}
          >
            <div className="glass-effect p-8 rounded-xl">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ background: theme.gradients.primary }}>
                <span className="text-4xl font-bold text-white">RS</span>
              </div>

              <h3 className="text-2xl font-bold mb-4 text-center" style={{ color: theme.colors.textPrimary }}>Roshan Sharma</h3>
              <p className="text-center mb-6" style={{ color: theme.colors.textSecondary }}>Full Stack & Mobile Developer</p>

              <div className="flex justify-center gap-4 mb-6">
                <motion.a
                  href="https://github.com/Roshan-Sharma09"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 glass-effect rounded-full flex items-center justify-center transition-colors"
                  style={{ color: 'var(--color-text-secondary)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                >
                  G
                </motion.a>
                <motion.a
                  href="https://linkedin.com/in/roshan-sharma70"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 glass-effect rounded-full flex items-center justify-center transition-colors"
                  style={{ color: 'var(--color-text-secondary)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                >
                  L
                </motion.a>
                <motion.a
                  href="mailto:roshansharma7250@gmail.com"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 glass-effect rounded-full flex items-center justify-center transition-colors"
                  style={{ color: 'var(--color-text-secondary)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                >
                  @
                </motion.a>
              </div>

              <div className="text-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary"
                >
                  Download Resume
                </motion.button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUpVariants}
          >
            <div className="glass-effect p-8 rounded-xl">
              <div className="flex gap-2 mb-6">
                {tabs.map((tab) => (
                  <motion.button
                    key={tab.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === tab.id
                        ? 'bg-gradient-primary text-white'
                        : 'glass-effect text-text-secondary hover:text-white'
                      }`}
                  >
                    {tab.label}
                  </motion.button>
                ))}
              </div>

              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {content[activeTab as keyof typeof content].map((paragraph, index) => (
                  <p key={index} className="leading-relaxed" style={{ color: theme.colors.textSecondary }}>
                    {paragraph}
                  </p>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={scaleInVariants}
          className="mt-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { number: '10+', label: 'Projects Delivered' },
              { number: '8.6', label: 'CGPA Score' },
              { number: '2025', label: 'Bilothon Winner' },
              { number: '2026', label: 'Graduation' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={scaleInVariants}
                whileHover={{ scale: 1.05 }}
                className="glass-effect p-6 rounded-xl"
              >
                <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-sm" style={{ color: theme.colors.textSecondary }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;