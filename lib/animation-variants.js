export const titleItemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export const headerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { delayChildren: 0.3, staggerChildren: 0.1 },
  },
};

export const overlappingTextVariants = {
  animate: {
    y: [0, -5, 0],
    transition: { duration: 10, repeat: Infinity, ease: "easeInOut" },
  },
};

export const cardHoverVariants = {
  initial: { scale: 1, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' },
  hover: {
    scale: 1.05,
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    transition: { type: 'spring', stiffness: 300, damping: 10 },
  },
};

export const viewEntryVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};
