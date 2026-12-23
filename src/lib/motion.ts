export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.9,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const scaleReveal = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.85,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const VIEWPORT_ONCE = { once: true, amount: 0.16 } as const;
