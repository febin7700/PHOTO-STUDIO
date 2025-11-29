import React from 'react';
import { motion } from 'framer-motion';
// NOTE: In a real app, these would be imported from:
// import HeaderSection from '../components/sections/HeaderSection';
// import ServiceCard from '../components/ui/ServiceCard';
// import { SERVICES_DATA, IMAGE_PATHS } from '../lib/constants';
// import { viewEntryVariants } from '../lib/animation-variants';

// --- Placeholder for Imported Components/Data ---
const HeaderSection = ({ children }) => <div id="HeaderSection">{children}</div>; // Placeholder
const ServiceCard = ({ title, imageSrc }) => <div className="p-4 bg-white shadow rounded-lg">{title}</div>; // Placeholder
const SERVICES_DATA = [
  { title: "Wedding", imageSrc: "https://placehold.co/400x500/A0A0A0/242424?text=W" },
  { title: "Reception", imageSrc: "https://placehold.co/400x500/B8B8B8/242424?text=R" },
  { title: "Haldi", imageSrc: "https://placehold.co/400x500/CFCFCF/242424?text=H" },
];
const IMAGE_PATHS = { 
  WEDDING_COUPLE_1: "https://placehold.co/400x500/A0A0A0/242424?text=Couple+Shot+1",
  WEDDING_COUPLE_2: "https://placehold.co/400x500/B8B8B8/242424?text=Couple+Shot+2",
  WEDDING_COUPLE_3: "https://placehold.co/400x500/CFCFCF/242424?text=Couple+Shot+3",
};
const viewEntryVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};
// --- End Placeholder ---

// --- Inline Component for Image Collage (Would be components/sections/ImageCollageSection.jsx) ---
const ImageCollageSection = () => (
  <div className="relative w-full py-16 px-4 md:px-12 bg-gray-100 overflow-hidden">
    <motion.div
      className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 items-center"
      initial="hidden"
      whileInView="visible"
      variants={viewEntryVariants}
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Text Content */}
      <div className="lg:w-1/3 p-6">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">The Art of the Candid Moment</h2>
        <p className="text-gray-600 leading-relaxed">
          Our style focuses on natural light, genuine emotion, and timeless storytelling. We blend cinematic quality with documentary spontaneity to create memories that last a lifetime.
        </p>
      </div>
      {/* Dynamic Image Collage */}
      <div className="lg:w-2/3 relative h-[500px] w-full">
        {/* Large Central Image (Rotated and Clipped) */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[450px] overflow-hidden shadow-2xl bg-white"
          style={{ clipPath: 'polygon(20% 0%, 100% 0%, 80% 100%, 0% 100%)' }}
        >
          <img src={IMAGE_PATHS.WEDDING_COUPLE_1} alt="Smiling Couple" className="w-full h-full object-cover" />
        </div>
        {/* Small Overlapping Image 1 (Top Left) */}
        <div className="absolute top-0 left-0 w-48 h-64 overflow-hidden rounded-lg shadow-xl">
          <img src={IMAGE_PATHS.WEDDING_COUPLE_2} alt="Pre-Wedding" className="w-full h-full object-cover" />
        </div>
        {/* Small Overlapping Image 2 (Bottom Right) */}
        <div className="absolute bottom-0 right-0 w-48 h-64 overflow-hidden rounded-lg shadow-xl">
          <img src={IMAGE_PATHS.WEDDING_COUPLE_3} alt="Haldi Ceremony" className="w-full h-full object-cover" />
        </div>
      </div>
    </motion.div>
  </div>
);

// --- Inline Component for Category Grid (Would be components/sections/CategoryGridSection.jsx) ---
const CategoryGridSection = () => (
  <div className="w-full py-20 px-4 md:px-12">
    <motion.h2
      className="text-center text-4xl font-extrabold text-gray-800 mb-12"
      initial="hidden"
      whileInView="visible"
      variants={viewEntryVariants}
      viewport={{ once: true, amount: 0.5 }}
    >
      Our Specialized Services
    </motion.h2>
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
      {SERVICES_DATA.map((service, index) => (
        // NOTE: This uses the imported ServiceCard component
        <ServiceCard key={index} title={service.title} imageSrc={service.imageSrc} />
      ))}
    </div>
  </div>
);

// --- Inline Component for Footer (Would be components/layout/Footer.jsx) ---
const Footer = () => (
  <footer className="w-full bg-gray-900 text-white p-8 text-center mt-12">
    <p>&copy; {new Date().getFullYear()} Lens Club Studio. All Rights Reserved.</p>
  </footer>
);


const App = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      {/* Load Tailwind CSS and custom fonts (This would be in pages/_app.js and styles/globals.css) */}
      <script src="https://cdn.tailwindcss.com"></script>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
        body { background: radial-gradient(circle at top right, #f8f8f8 0%, #ffffff 100%); }
        .text-7xl { font-size: 4.5rem; }
        .text-9xl { font-size: 7rem; }
        @media (max-width: 768px) {
          .text-7xl { font-size: 3rem; }
          .text-9xl { font-size: 5rem; }
        }
      `}</style>

      {/* Main Page Composition */}
      <HeaderSection />
      <ImageCollageSection />
      <CategoryGridSection />
      <Footer />
    </div>
  );
};

export default App;
