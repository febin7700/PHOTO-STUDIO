"use client";

import { motion } from "framer-motion";
import OverlappingTextBackground from "../ui/OverlappingTextBackground";
import { headerContainerVariants, titleItemVariants } from "@/lib/animation-variants";
import { IMAGE_PATHS } from "@/lib/constants"; // <-- fixed import path

const HeaderSection = () => {
  return (
    <motion.header
      className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden flex items-center justify-start p-8 md:p-12"
      variants={headerContainerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Background overlapping animated text */}
      <OverlappingTextBackground />

      {/* Camera Image */}
      <motion.img
        src={IMAGE_PATHS.CAMERA}
        alt="Professional Camera"
        className="absolute top-8 right-0 w-64 md:w-96 transform rotate-12 opacity-80"
        initial={{ x: "100%", rotate: 12, scale: 0.8 }}
        animate={{ x: "-10%", scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      />

      <div className="relative z-10">
        {/* Main Header Title */}
        <motion.h1
          className="text-7xl md:text-9xl font-extrabold"
          variants={headerContainerVariants} // parent container controls stagger
          style={{
            background: "linear-gradient(45deg,#FF69B4,#8A2BE2)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(3px 3px 5px rgba(138,43,226,0.7))",
          }}
        >
          <motion.span variants={titleItemVariants}>LENS</motion.span>
          <motion.span variants={titleItemVariants} className="block md:inline">
            {" "}CLUB!
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-2xl text-gray-700 mt-2 font-light"
          variants={titleItemVariants}
        >
          Capturing Moments, Creating Art.
        </motion.p>
      </div>
    </motion.header>
  );
};

export default HeaderSection;
