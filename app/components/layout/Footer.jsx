"use client"

import { motion } from "framer-motion";

const Footer = () => (
  <motion.footer className="w-full bg-gray-900 text-white py-16 px-4 md:px-12 mt-20"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true, amount: 0.3 }}
  >
    <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-gray-700 pb-10">
      <div>
        <h3 className="text-2xl font-extrabold mb-4" style={{background:'linear-gradient(90deg, #FF69B4, #8A2BE2)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>LENS CLUB!</h3>
        <p className="text-gray-400 text-sm">Crafting memories with light and passion since 2015.</p>
      </div>
      <div>
        <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
        <ul className="space-y-2">{['About Us','Pricing','Testimonials','FAQ'].map(link=>(
          <li key={link}><a href={`#${link.toLowerCase().replace(' ','-')}`} className="text-gray-400 hover:text-purple-400">{link}</a></li>
        ))}</ul>
      </div>
      <div>
        <h4 className="font-semibold text-lg mb-4">Services</h4>
        <ul className="space-y-2">{['Wedding Films','Pre-Wedding','Maternity','Events'].map(link=>(
          <li key={link}><a href={`#${link.toLowerCase().replace(' ','-')}`} className="text-gray-400 hover:text-purple-400">{link}</a></li>
        ))}</ul>
      </div>
      <div>
        <h4 className="font-semibold text-lg mb-4">Contact</h4>
        <p className="text-gray-400">Email: hello@lensclub.com</p>
        <p className="text-gray-400">Phone: +1 234 567 890</p>
        <div className="flex space-x-4 mt-4">
          {[{ icon: '📷', name: 'Instagram', href: '#instagram' },{ icon: '📘', name: 'Facebook', href: '#facebook' }].map(link=>(
            <motion.a key={link.name} href={link.href} className="text-2xl hover:text-purple-400" whileHover={{ scale: 1.2, rotate: 10 }}>{link.icon}</motion.a>
          ))}
        </div>
      </div>
    </div>
    <div className="text-center pt-8 text-gray-500 text-sm">&copy; {new Date().getFullYear()} Lens Club Studio. Crafted with love and light.</div>
  </motion.footer>
);

export default Footer;
