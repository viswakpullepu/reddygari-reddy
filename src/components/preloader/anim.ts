export const opacity = {
  initial: {
    opacity: 0
  },
  enter: {
    opacity: 0.75,
    transition: { duration: 1, delay: 0.2 }
  }
};

export const slideUp = {
  initial: {
    top: 0
  },
  exit: {
    top: '-100dvh',
    pointerEvents: 'none' as const,
    transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] as const, delay: 0 }
  }
};
