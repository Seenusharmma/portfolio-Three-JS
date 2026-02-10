'use client';

import { motion } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { useGSAPAnimations, scrollReveal } from '@/lib/animations';
import { fadeInUpVariants } from '@/lib/animations';
import { theme } from '@/lib/theme';

const experiences = [
  {
    title: 'Freelance Full-Stack Developer',
    company: 'E-commerce Platform',
    period: '2024 – 2025',
    type: 'Freelance',
    description: 'Built custom MERN-based e-commerce solution with Razorpay integration. Implemented authentication, cart, wishlist, and order tracking. Optimized performance and SEO for better conversion rates.',
  },
  {
    title: 'Full Stack Developer',
    company: 'Personal Projects',
    period: '2023 – 2024',
    type: 'Projects',
    description: 'Developed WebUi.in service platform and Snatcher.in e-commerce system. Created reusable React components and Express APIs. Focused on responsive design and scalable architecture.',
  },
  {
    title: 'Mobile App Developer',
    company: 'React Native Projects',
    period: '2022 – 2023',
    type: 'Mobile',
    description: 'Built cross-platform mobile applications using React Native. Implemented secure authentication, real-time features, and optimized performance for both iOS and Android platforms.',
  },
];

const Experience = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  useGSAPAnimations();

  useEffect(() => {
    if (timelineRef.current) {
      const timelineItems = timelineRef.current.querySelectorAll('.timeline-item');
      timelineItems.forEach((item, index) => {
        scrollReveal(item, { delay: index * 0.2 });
      });
    }
  }, []);

  return (
    <section id="experience" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUpVariants}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Experience & Journey
          </h2>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: theme.colors.textSecondary }}>
            My professional journey and the skills I've acquired along the way
          </p>
        </motion.div>

        <div ref={timelineRef} className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 transform -translate-x-1/2" style={{ background: theme.gradients.primary }} />

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUpVariants}
                className={`timeline-item relative flex items-center mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
              >
                <div className="flex-1" />

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-8 h-8 rounded-full border-4 z-10 mx-4 md:mx-0"
                  style={{ background: theme.gradients.primary, borderColor: theme.colors.background }}
                />

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`flex-1 glass-effect p-6 rounded-xl ${index % 2 === 0 ? 'md:mr-8 md:pr-12' : 'md:ml-8 md:pl-12'
                    }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold" style={{ color: theme.colors.textPrimary }}>{exp.title}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${exp.type === 'Projects' ? 'bg-green-500/20 text-success' :
                        exp.type === 'Freelance' ? 'bg-purple-500/20 text-primary' :
                          exp.type === 'Mobile' ? 'bg-orange-500/20 text-accent' :
                            'bg-blue-500/20 text-secondary'
                      }`}>
                      {exp.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mb-3">
                    <span className="font-medium" style={{ color: theme.colors.textSecondary }}>{exp.company}</span>
                    <span className="text-text-muted text-sm">•</span>
                    <span className="text-sm" style={{ color: theme.colors.textMuted }}>{exp.period}</span>
                  </div>

                  <p className="leading-relaxed" style={{ color: theme.colors.textSecondary }}>{exp.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUpVariants}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-8">Open to Opportunities</h3>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="glass-effect p-6 rounded-xl flex-1 max-w-sm"
            >
              <h4 className="text-lg font-semibold text-secondary mb-3">🚀 Freelance Projects</h4>
              <p className="text-text-secondary">
                Available for web development projects, from landing pages to full-stack applications.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="glass-effect p-6 rounded-xl flex-1 max-w-sm"
            >
              <h4 className="text-lg font-semibold text-primary mb-3">💼 Internships</h4>
              <p className="text-text-secondary">
                Seeking challenging internship opportunities to expand my skills and contribute to innovative projects.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;