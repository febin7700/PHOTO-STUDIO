import { motion } from "framer-motion";

import { overlappingTextVariants } from "@/lib/animation-variants";
import { OVERLAPPING_TEXTS } from "@/lib/constants";


const OverlappingTextBackground = () => (
  <motion.div
    className="absolute top-0 right-0 h-full w-full opacity-10 pointer-events-none"
    variants={overlappingTextVariants}
    animate="animate"
  >
    {OVERLAPPING_TEXTS.map((text, index) => (
      <motion.p
        key={index}
        className="absolute text-7xl md:text-[10rem] font-black text-gray-500 whitespace-nowrap tracking-widest leading-none"
        style={{
          top: `${10 + index * 15}%`,
          right: `${-20 + index * 5}%`,
          transform: `rotate(${10 + index * 5}deg)`,
          zIndex: -1,
        }}
        initial={{ x: '100%', rotate: 10 + index * 5 }}
        animate={{ x: '-50%' }}
        transition={{
          x: { duration: 25 + index * 5, repeat: Infinity, repeatType: "loop", ease: "linear" },
        }}
      >
        {text}
      </motion.p>
    ))}
  </motion.div>
);

export default OverlappingTextBackground;
