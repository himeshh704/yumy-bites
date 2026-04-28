import { motion } from 'framer-motion';
import { mockProducts } from '../data/mockData';
import ProductCard from '../components/ProductCard';

export default function FeaturedProducts() {
  return (
    <section id="featured" className="py-24 px-6 md:px-12 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Handcrafted Treats</h2>
          <p className="text-choco/70 max-w-2xl mx-auto">Browse our signature collection of cakes, cupcakes, and chocolates. Every piece is a work of art.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 50 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}