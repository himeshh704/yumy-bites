import { motion } from 'framer-motion';

export default function Story() {
  return (
    <section id="story" className="py-24 px-6 md:px-12 bg-cream/50">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square rounded-full overflow-hidden border-8 border-white shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1000&auto=format&fit=crop" 
              alt="Baking process" 
              className="w-full h-full object-cover"
            />
          </div>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-8 -right-8 w-32 h-32 bg-gold rounded-full flex items-center justify-center text-forest font-bold text-center p-4 shadow-lg border-4 border-white"
          >
            100%<br/>Handmade
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Baked with Love, <br/>Served with Joy.</h2>
          <p className="text-lg text-choco/80 mb-6 leading-relaxed">
            At Yummy Bites Nutriment, we believe that every dessert should tell a story. We don't just bake; we craft experiences. Using only the finest ingredients, our artisan bakers spend hours perfecting each recipe so that every bite feels like a warm hug.
          </p>
          <p className="text-lg text-choco/80 mb-8 leading-relaxed">
            No preservatives. No shortcuts. Just pure, unadulterated passion for sweets.
          </p>
          <div className="flex gap-4">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-cream flex-1 text-center">
              <h4 className="font-bold text-caramel text-2xl mb-1">5k+</h4>
              <p className="text-sm font-semibold">Happy Customers</p>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-cream flex-1 text-center">
              <h4 className="font-bold text-caramel text-2xl mb-1">100%</h4>
              <p className="text-sm font-semibold">Fresh Ingredients</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}