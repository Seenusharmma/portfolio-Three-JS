'use client';

import { motion } from 'framer-motion';
// Assuming these are defined in your project, otherwise replace with standard objects
import { fadeInUpVariants, fadeInLeftVariants } from '@/lib/animations';
import dynamic from 'next/dynamic';

const Scene3D = dynamic(() => import('@/components/three/Scene3D'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-transparent">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  ),
});

const Hero = () => {
  return (
    <section
      id="home"
      // Use min-h-[100dvh] for better mobile browser support (address bar handling)
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden py-20 lg:py-0"
      style={{ backgroundColor: 'var(--color-background)' }}
    >
      {/* Background Gradient */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(99,102,241,0.05), rgba(34,211,238,0.05))',
        }}
      />

      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[60vh] grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">

          {/* Left Side - Text Content */}
          {/* Order-2 on mobile (below image), Order-1 on Desktop */}
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="w-full"
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
              >
                Hi, I'm{' '}
                <span className="gradient-text block mt-2 sm:inline sm:mt-0">
                  Roshan Sharma
                </span>
                <span className="block mt-2 text-2xl sm:text-3xl md:text-4xl text-gray-300 font-semibold">
                  Full Stack Developer
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                className="mx-auto mb-8 max-w-2xl text-base leading-relaxed sm:text-lg md:text-xl lg:mx-0"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                Building end-to-end web applications, e-commerce platforms, and
                cross-platform mobile apps. Specialized in MERN stack & React
                Native with production-ready solutions.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                // Buttons center on mobile, left align on desktop
                className="flex flex-col w-full items-center gap-4 sm:w-auto sm:flex-row sm:justify-center lg:justify-start"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary w-full px-8 py-3 rounded-lg bg-primary text-white font-medium sm:w-auto"
                  onClick={() =>
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  View Projects
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary w-full px-8 py-3 rounded-lg border border-border text-white font-medium hover:bg-surface sm:w-auto"
                  onClick={() =>
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Hire Me
                </motion.button>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Side - 3D Model */}
          {/* Order-1 on mobile (top), Order-2 on Desktop. 
              Height is smaller on mobile to not take up entire screen. */}
          <div className="order-1 flex h-[35vh] w-full items-center justify-center lg:order-2 lg:h-[600px]">
            <div className="relative h-full w-full">
              {/* Added pointer-events-none to container if scene blocks text scrolling, 
                   but usually you want pointer events for orbit controls. 
                   Ensure your Scene3D handles touch properly. */}
              <div className="absolute inset-0 z-0 flex items-center justify-center opacity-90 lg:opacity-100">
                <Scene3D />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll Indicator - Hidden on very short screens to avoid overlap */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 md:block"
      >
        <div
          className="flex h-10 w-6 justify-center rounded-full border-2 p-1"
          style={{ borderColor: 'var(--color-text-muted)' }}
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="h-2 w-1 rounded-full"
            style={{ backgroundColor: 'var(--color-text-muted)' }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;