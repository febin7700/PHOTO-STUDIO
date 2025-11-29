"use client"

import { viewEntryVariants } from "@/lib/animation-variants";
import { IMAGE_PATHS } from "@/lib/constants";
import { motion } from "framer-motion";



const ImageCollageSection = () => (
  <div className="relative w-full py-16 px-4 md:px-12 bg-gray-50 overflow-hidden" id="portfolio">
    <motion.div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 items-center"
      initial="hidden"
      whileInView="visible"
      variants={viewEntryVariants}
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Images */}
      <div className="lg:w-2/3 relative h-[500px] w-full order-1 lg:order-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[450px] overflow-hidden shadow-2xl bg-gray-50 rounded-xl"
          style={{ clipPath: 'polygon(15% 0%, 100% 0%, 85% 100%, 0% 100%)' }}
        >
          <img src={IMAGE_PATHS.WEDDING_COUPLE_1} alt="Smiling Couple" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
        </div>
        <motion.div className="absolute top-0 left-0 w-48 h-64 overflow-hidden rounded-lg shadow-xl border-4 border-white"
          initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.6 }} viewport={{ once: true }}>
          <img src={IMAGE_PATHS.WEDDING_COUPLE_2} alt="Pre-Wedding" className="w-full h-full object-cover" />
        </motion.div>
        <motion.div className="absolute bottom-0 right-0 w-48 h-64 overflow-hidden rounded-lg shadow-xl border-4 border-white"
          initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.6 }} viewport={{ once: true }}>
          <img src={IMAGE_PATHS.WEDDING_COUPLE_3} alt="Haldi Ceremony" className="w-full h-full object-cover" />
        </motion.div>
      </div>

      {/* Text */}
      <div className="lg:w-1/3 p-6 order-2 lg:order-none">
        <h2 className="text-4xl font-serif font-bold text-gray-800 mb-4">The Art of the Candid Moment</h2>
        <p className="text-gray-600 leading-relaxed text-lg">
          Our style focuses on natural light, genuine emotion, and timeless storytelling. We blend cinematic quality with documentary spontaneity to create memories that last a lifetime. Every frame is a narrative.
        </p>
        <button className="mt-6 bg-purple-600 text-white py-3 px-8 rounded-full hover:bg-purple-700 transition duration-300 shadow-lg font-medium">
          View Full Portfolio
        </button>
      </div>
    </motion.div>
  </div>
);

export default ImageCollageSection;
