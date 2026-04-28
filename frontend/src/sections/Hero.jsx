import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-b from-cream to-white">
      {/* Decorative background blobs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-gold/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-caramel/20 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center z-10">
        <motion.div 
          style={{ opacity, y: y2 }}
          className="text-center md:text-left"
        >
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block py-1 px-4 rounded-full bg-gold/20 text-forest font-bold text-sm tracking-widest uppercase mb-6"
          >
            Taste with Trust
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold leading-tight mb-6"
          >
            Handmade <span className="text-caramel">Delights</span> <br/> Just for You
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-choco/80 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed font-medium"
          >
            Experience the warmth of our artisanal bakery. Every treat is freshly baked with premium ingredients, crafted by hand, and ready to bring a smile to your face.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <a 
              href="#featured"
              className="inline-block bg-forest text-white px-8 py-4 rounded-full font-bold shadow-xl shadow-forest/30 hover:shadow-2xl hover:shadow-forest/40 hover:-translate-y-1 transition-all"
            >
              Explore Our Menu
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          style={{ y: y1 }}
          className="relative h-[400px] md:h-[600px] hidden md:block"
        >
          <motion.img 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            src="https://images.unsplash.com/photo-1587668178277-295251f900ce?q=80&w=800&auto=format&fit=crop" 
            alt="Delicious Cupcake" 
            className="absolute top-10 right-0 w-64 h-64 object-cover rounded-[3rem] shadow-2xl rotate-6 border-4 border-white"
          />
          <motion.img 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            src="https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=800&auto=format&fit=crop" 
            alt="Chocolate Cake" 
            className="absolute bottom-10 left-10 w-72 h-72 object-cover rounded-[3rem] shadow-2xl -rotate-6 border-4 border-white"
          />
        </motion.div>
      </div>
    </section>
  );
}