'use client';

import { motion } from 'framer-motion';
import { scaleInVariants, fadeInUpVariants, staggerContainer } from '@/lib/animations';
import { theme } from '@/lib/theme';

const skills = [
  { name: 'React.js', level: 95, category: 'Frontend' },
  { name: 'Next.js', level: 90, category: 'Frontend' },
  { name: 'Tailwind CSS', level: 95, category: 'Frontend' },
  { name: 'React Native', level: 85, category: 'Mobile' },
  { name: 'Node.js', level: 90, category: 'Backend' },
  { name: 'Express.js', level: 88, category: 'Backend' },
  { name: 'MongoDB', level: 85, category: 'Backend' },
  { name: 'JavaScript', level: 95, category: 'Languages' },
  { name: 'HTML/CSS', level: 92, category: 'Languages' },
  { name: 'Java', level: 75, category: 'Languages' },
  { name: 'Go', level: 70, category: 'Languages' },
  { name: 'Git/GitHub', level: 90, category: 'Tools' },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUpVariants}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Technical Skills
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Expertise in modern web technologies and development practices
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={scaleInVariants}
              whileHover={{ scale: 1.02 }}
              className="glass-effect p-6 rounded-xl"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
                <span className="text-sm text-text-muted bg-surface-soft px-3 py-1 rounded-full">
                  {skill.category}
                </span>
              </div>

              <div className="relative h-3 bg-surface rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.1 * index }}
                  className="absolute top-0 left-0 h-full rounded-full"
                  style={{ background: theme.gradients.primary }}
                />
              </div>

              <div className="mt-2 text-right">
                <span className="text-sm font-medium text-text-secondary">{skill.level}%</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUpVariants}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          {['Production Ready', 'Scalable', 'Secure', 'Performance'].map((feature, index) => (
            <motion.div
              key={feature}
              variants={scaleInVariants}
              whileHover={{ y: -5 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-white">{feature[0]}</span>
              </div>
              <h4 className="text-white font-medium">{feature}</h4>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;