import { motion } from 'framer-motion';
import { generateWALink } from '../data/mockData';
import { MessageCircle } from 'lucide-react';

export default function ProductCard({ product }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-choco/5 hover:shadow-2xl hover:shadow-caramel/20 transition-all duration-300 border border-cream/50"
    >
      <div className="h-64 overflow-hidden relative">
        <motion.img 
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold text-forest shadow-md">
          ${product.price}
        </div>
      </div>
      <div className="p-6">
        <span className="text-xs font-bold uppercase tracking-wider text-caramel mb-2 block">{product.category}</span>
        <h3 className="text-xl font-bold mb-2">{product.name}</h3>
        <p className="text-choco/70 text-sm mb-6 line-clamp-2">{product.description}</p>
        
        <motion.a
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          href={generateWALink(product.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-forest text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
        >
          <MessageCircle size={18} />
          Enquire Now
        </motion.a>
      </div>
    </motion.div>
  );
}