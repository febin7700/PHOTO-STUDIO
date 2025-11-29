import { cardHoverVariants } from "@/lib/animation-variants";
import { motion } from "framer-motion";


const ServiceCard = ({ title, imageSrc }) => (
  <motion.div
    className="relative group overflow-hidden rounded-xl cursor-pointer shadow-2xl transition-transform duration-300 min-h-[300px]"
    variants={cardHoverVariants}
    initial="initial"
    whileHover="hover"
  >
    <img
      src={imageSrc}
      alt={title}
      className="w-full h-full absolute inset-0 object-cover object-center transition-all duration-500 group-hover:scale-110"
      onError={(e) => { e.target.src = 'https://placehold.co/400x500/808080/FFFFFF?text=Image+Missing'; }}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
    <div className="absolute bottom-0 left-0 p-6 z-10">
      <h3 className="text-white text-3xl font-serif tracking-wider" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
        {title}
      </h3>
    </div>
  </motion.div>
);

export default ServiceCard;
