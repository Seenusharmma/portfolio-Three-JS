'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { fadeInUpVariants, scaleInVariants } from '@/lib/animations';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { theme } from '@/lib/theme';

const projects = [
  {
    title: 'WebUi.in',
    description: 'Service-based platform offering web development, app development, UI/UX, and branding services. Features responsive design and SEO-friendly architecture.',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js'],
    image: '/projects/webui.jpg',
    liveUrl: 'https://webui.in',
    githubUrl: 'https://github.com/Roshan-Sharma09',
  },
  {
    title: 'Snatcher.in',
    description: 'Full-featured MERN e-commerce system with authentication, cart, orders, and admin management. Built reusable React components and scalable Express APIs.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    image: '/projects/snatcher.jpg',
    liveUrl: 'https://snatcher.in',
    githubUrl: 'https://github.com/Roshan-Sharma09',
  },
  {
    title: 'MyKart',
    description: 'Scalable MERN shopping platform with Razorpay integration. Features search, filters, checkout, and order history with optimized backend queries.',
    tech: ['MERN Stack', 'Razorpay API', 'JWT Auth', 'Redux'],
    image: '/projects/mykart.jpg',
    liveUrl: 'https://mykart-demo.vercel.app',
    githubUrl: 'https://github.com/Roshan-Sharma09',
  },
  {
    title: 'Mobile App Portfolio',
    description: 'Cross-platform mobile applications built with React Native. Includes secure authentication, real-time features, and performance optimization.',
    tech: ['React Native', 'Expo', 'Firebase', 'Redux'],
    image: '/projects/mobile.jpg',
    liveUrl: '#',
    githubUrl: 'https://github.com/Roshan-Sharma09',
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={scaleInVariants}
      whileHover={{ y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="glass-effect rounded-xl overflow-hidden"
    >
      <div className="relative h-48 flex items-center justify-center" style={{ background: theme.gradients.primary }}>
        <div className="text-6xl font-bold text-white/20">
          {project.title[0]}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4"
        >
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="px-4 py-2 bg-white text-black rounded-lg font-medium"
          >
            Live Demo
          </motion.a>
          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="px-4 py-2 glass-effect text-white rounded-lg font-medium"
          >
            Code
          </motion.a>
        </motion.div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-3" style={{ color: theme.colors.textPrimary }}>{project.title}</h3>
        <p className="mb-4 line-clamp-3" style={{ color: theme.colors.textSecondary }}>{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="text-xs px-3 py-1 bg-surface-soft text-primary rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="section-padding" style={{ backgroundColor: theme.colors.surface }}>
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUpVariants}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Featured Projects
          </h2>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: theme.colors.textSecondary }}>
            Explore my latest work and see how I bring ideas to life
          </p>
        </motion.div>

        <div className="block lg:hidden">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            className="pb-12"
          >
            {projects.map((project, index) => (
              <SwiperSlide key={project.title}>
                <ProjectCard project={project} index={index} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
          className="hidden lg:grid lg:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;