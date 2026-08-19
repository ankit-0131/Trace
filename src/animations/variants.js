export const heroEntry = {
  initial: {
    rotateX: 18,
    rotateY: -8,
    rotateZ: 2,
    scale: 0.86,
    y: 90,
    opacity: 0,
  },
  animate: {
    rotateX: 0,
    rotateY: 0,
    rotateZ: 0,
    scale: 1,
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      damping: 28,
      stiffness: 95,
      mass: 0.85,
    },
  },
};

export const sectionReveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1], // easeOutExpo
    },
  },
};

export const containerStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const itemStagger = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

export const diagnosticLogReveal = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      damping: 18,
      stiffness: 110,
    },
  },
};
