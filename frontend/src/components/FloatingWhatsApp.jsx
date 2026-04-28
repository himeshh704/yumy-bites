import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { WA_NUMBER } from '../data/mockData';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={`https://wa.me/${WA_NUMBER}?text=Hi%20Yummy%20Bites!%20I'd%20like%20to%20know%20more%20about%20your%20delights.`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:shadow-[#25D366]/40"
    >
      <MessageCircle size={32} />
    </motion.a>
  );
}