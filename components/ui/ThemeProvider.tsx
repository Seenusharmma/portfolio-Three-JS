import { theme } from '@/lib/theme';

// Theme-aware component props
export interface ThemeComponentProps {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

// Theme-aware button component
export const ThemeButton = ({ 
  variant = 'primary', 
  className = '', 
  style = {}, 
  children, 
  ...props 
}: ThemeComponentProps & { variant?: 'primary' | 'secondary' | 'accent' }) => {
  const variantStyles = {
    primary: {
      background: theme.gradients.primary,
      color: '#ffffff',
      padding: `${theme.spacing.md} ${theme.spacing.xl}`,
      borderRadius: theme.radius.md,
      border: 'none',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    secondary: {
      background: theme.gradients.glass,
      color: theme.colors.textPrimary,
      padding: `${theme.spacing.md} ${theme.spacing.xl}`,
      borderRadius: theme.radius.md,
      border: `1px solid ${theme.colors.border}`,
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    accent: {
      background: theme.gradients.accent,
      color: '#ffffff',
      padding: `${theme.spacing.md} ${theme.spacing.xl}`,
      borderRadius: theme.radius.md,
      border: 'none',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
  };

  return (
    <button 
      className={`${className} btn-${variant}`}
      style={{ ...variantStyles[variant], ...style }}
      {...props}
    >
      {children}
    </button>
  );
};

// Theme-aware text component
export const ThemeText = ({ 
  variant = 'body', 
  className = '', 
  style = {}, 
  children, 
  ...props 
}: ThemeComponentProps & { variant?: 'heading' | 'body' | 'muted' | 'secondary' }) => {
  const variantStyles = {
    heading: {
      color: theme.colors.textPrimary,
      fontFamily: theme.fonts.heading,
      fontSize: theme.fontSizes['2xl'],
      fontWeight: 700,
    },
    body: {
      color: theme.colors.textPrimary,
      fontFamily: theme.fonts.body,
      fontSize: theme.fontSizes.base,
    },
    muted: {
      color: theme.colors.textMuted,
      fontFamily: theme.fonts.body,
      fontSize: theme.fontSizes.sm,
    },
    secondary: {
      color: theme.colors.textSecondary,
      fontFamily: theme.fonts.body,
      fontSize: theme.fontSizes.base,
    },
  };

  const Component = variant === 'heading' ? 'h1' : 'p';
  
  return (
    <Component 
      className={`${className} text-${variant}`}
      style={{ ...variantStyles[variant], ...style }}
      {...props}
    >
      {children}
    </Component>
  );
};