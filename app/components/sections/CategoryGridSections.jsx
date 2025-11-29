"use client"
import { motion } from "framer-motion";


import ServiceCard from "../ui/ServiceCard";
import { viewEntryVariants } from "@/lib/animation-variants";
import { SERVICES_DATA } from "@/lib/constants";

const CategoryGridSection = () => (
  <div className="w-full py-20 px-4 md:px-12" id="services">
    <motion.h2 className="text-center text-4xl font-extrabold text-gray-800 mb-12 font-serif"
      initial="hidden"
      whileInView="visible"
      variants={viewEntryVariants}
      viewport={{ once: true, amount: 0.5 }}
    >
      Our Specialized Services
    </motion.h2>
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
      {SERVICES_DATA.map((service, index) => (
        <ServiceCard key={index} title={service.title} imageSrc={service.imageSrc} />
      ))}
    </div>
  </div>
);

export default CategoryGridSection;
