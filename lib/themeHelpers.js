import { theme } from './theme';

// Helper functions to get theme values
export const getColor = (colorPath) => {
  const paths = colorPath.split('.');
  let value = theme.colors;
  for (const path of paths) {
    value = value[path];
  }
  return value;
};

export const getSpacing = (size) => theme.spacing[size];
export const getRadius = (size) => theme.radius[size];
export const getShadow = (shadow) => theme.shadows[shadow];
export const getGradient = (gradient) => theme.gradients[gradient];
export const getFontSize = (size) => theme.fontSizes[size];

// CSS custom properties helper
export const getCSSVar = (property) => `var(--color-${property})`;

// Theme-aware styles helper
export const getThemeStyles = (styles) => {
  return Object.keys(styles).reduce((acc, key) => {
    const value = styles[key];
    if (typeof value === 'string' && value.startsWith('theme.')) {
      const themePath = value.replace('theme.', '');
      acc[key] = getColor(themePath);
    } else {
      acc[key] = value;
    }
    return acc;
  }, {});
};