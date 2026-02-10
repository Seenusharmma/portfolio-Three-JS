'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SmoothScroll = () => {
  useEffect(() => {
    const updateScrollTrigger = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('load', updateScrollTrigger);
    window.addEventListener('resize', updateScrollTrigger);

    return () => {
      window.removeEventListener('load', updateScrollTrigger);
      window.removeEventListener('resize', updateScrollTrigger);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return null;
};

export default SmoothScroll;