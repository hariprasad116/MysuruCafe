export const EASE = {
  smooth: "easeInOut",
  spring: { type: 'spring' as const, stiffness: 100, damping: 20 },
  gentle: "easeOut",
};

export const DURATION = {
  fast: 0.3,
  normal: 0.6,
  slow: 1.0,
};

export const STAGGER = {
  fast: 0.05,
  normal: 0.1,
  slow: 0.15,
};

export const BREAKPOINTS = {
  xs: 320,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};
