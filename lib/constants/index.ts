export const ANIMATION_DURATION = {
  fast: 0.3,
  normal: 0.5,
  slow: 0.8,
} as const;

export const EASING = {
  easeInOut: 'power2.inOut',
  easeOut: 'power2.out',
  easeIn: 'power2.in',
  bounce: 'bounce.out',
} as const;

export const BREAKPOINTS = {
  mobile: 640,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
} as const;

export const COLORS = {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  accent: '#ec4899',
  dark: '#0f172a',
  light: '#f8fafc',
} as const;