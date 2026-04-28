const fs = require('fs');
const path = require('path');

function ensureDirSync(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function write(filePath, content) {
    ensureDirSync(path.dirname(filePath));
    fs.writeFileSync(filePath, content.trim());
}

const frontendDir = path.join(__dirname, 'frontend');
const backendDir = path.join(__dirname, 'backend');

// ==========================================
// BACKEND
// ==========================================
write(path.join(backendDir, '.env'), `
PORT=5000
MONGODB_URI=mongodb://localhost:27017/yummybites
`);

write(path.join(backendDir, 'models', 'Product.js'), `
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  category: { type: String },
  image: { type: String },
  price: { type: Number }
});

module.exports = mongoose.model('Product', productSchema);
`);

write(path.join(backendDir, 'models', 'Inquiry.js'), `
const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Inquiry', inquirySchema);
`);

write(path.join(backendDir, 'server.js'), `
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
const Product = require('./models/Product');
const Inquiry = require('./models/Inquiry');

app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/inquiries', async (req, res) => {
  try {
    const inquiry = new Inquiry(req.body);
    await inquiry.save();
    res.status(201).json(inquiry);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(\`Backend running on port \${PORT}\`));
`);

// ==========================================
// FRONTEND
// ==========================================
write(path.join(frontendDir, 'tailwind.config.js'), `
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FFF3E0',
        choco: '#3E2723',
        caramel: '#D4A373',
        forest: '#1A3D36',
        cherry: '#D32F2F',
        gold: '#F2C335',
      },
      fontFamily: {
        sans: ['"Nunito"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      }
    },
  },
  plugins: [],
}
`);

write(path.join(frontendDir, 'postcss.config.js'), `
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
`);

write(path.join(frontendDir, 'src', 'index.css'), `
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-cream text-choco font-sans antialiased overflow-x-hidden;
  }
  h1, h2, h3, h4, h5, h6 {
    @apply font-serif text-choco;
  }
}

.glossy-card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 8px 32px 0 rgba(62, 39, 35, 0.05);
}

.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
`);

write(path.join(frontendDir, 'src', 'App.jsx'), `
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </Router>
  );
}

export default App;
`);

write(path.join(frontendDir, 'src', 'main.jsx'), `
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
`);

write(path.join(frontendDir, 'src', 'data', 'mockData.js'), `
export const mockProducts = [
  {
    id: 1,
    name: "Classic Chocolate Fudge Cake",
    description: "Rich, dense chocolate layers with silky fudge frosting.",
    category: "Cakes",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1000&auto=format&fit=crop",
    price: 45
  },
  {
    id: 2,
    name: "Rainbow Vanilla Cupcake",
    description: "Soft vanilla base topped with colorful buttercream.",
    category: "Cupcakes",
    image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=1000&auto=format&fit=crop",
    price: 4
  },
  {
    id: 3,
    name: "Caramel Sea Salt Truffles",
    description: "Hand-rolled dark chocolate truffles with a caramel center.",
    category: "Chocolates",
    image: "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?q=80&w=1000&auto=format&fit=crop",
    price: 15
  },
  {
    id: 4,
    name: "Red Velvet Dream",
    description: "Classic red velvet with cream cheese frosting.",
    category: "Cakes",
    image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=1000&auto=format&fit=crop",
    price: 50
  },
  {
    id: 5,
    name: "Matcha Cream Cupcake",
    description: "Earthy matcha blended with sweet white chocolate cream.",
    category: "Cupcakes",
    image: "https://images.unsplash.com/photo-1557925923-33b251d59d18?q=80&w=1000&auto=format&fit=crop",
    price: 5
  },
  {
    id: 6,
    name: "Assorted Pralines Box",
    description: "A luxury selection of nutty and fruity chocolate pralines.",
    category: "Chocolates",
    image: "https://images.unsplash.com/photo-1526080676457-4544bb0ab694?q=80&w=1000&auto=format&fit=crop",
    price: 25
  }
];

export const WA_NUMBER = "916376240115";

export function generateWALink(productName) {
  const message = \`Hi Yummy Bites! I am interested in the \${productName}. Could you please share more details?\`;
  return \`https://wa.me/\${WA_NUMBER}?text=\${encodeURIComponent(message)}\`;
}
`);

write(path.join(frontendDir, 'src', 'components', 'Navbar.jsx'), `
import { motion } from 'framer-motion';
import { ShoppingBag, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="fixed w-full z-50 glossy-card py-4 px-6 md:px-12 flex justify-between items-center"
    >
      <Link to="/" className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-forest flex items-center justify-center text-white font-serif font-bold text-xl overflow-hidden shadow-md">
          YB
        </div>
        <div>
          <h1 className="text-xl font-bold text-forest leading-none tracking-wide">Yummy Bites</h1>
          <span className="text-xs text-caramel font-semibold uppercase tracking-widest">Nutriment</span>
        </div>
      </Link>
      
      <div className="hidden md:flex gap-8 items-center font-semibold text-choco/80">
        <a href="#featured" className="hover:text-caramel transition-colors">Treats</a>
        <a href="#story" className="hover:text-caramel transition-colors">Our Story</a>
        <a href="#visit" className="hover:text-caramel transition-colors">Visit Bakery</a>
        <motion.a 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="#featured"
          className="bg-forest text-white px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2"
        >
          <ShoppingBag size={18} />
          Order Now
        </motion.a>
      </div>

      <button className="md:hidden text-forest">
        <Menu size={28} />
      </button>
    </motion.nav>
  );
}
`);

write(path.join(frontendDir, 'src', 'components', 'ProductCard.jsx'), `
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
          \${product.price}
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
`);

write(path.join(frontendDir, 'src', 'components', 'FloatingWhatsApp.jsx'), `
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { WA_NUMBER } from '../data/mockData';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={\`https://wa.me/\${WA_NUMBER}?text=Hi%20Yummy%20Bites!%20I'd%20like%20to%20know%20more%20about%20your%20delights.\`}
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
`);

write(path.join(frontendDir, 'src', 'components', 'Footer.jsx'), `
export default function Footer() {
  return (
    <footer className="bg-choco text-cream py-12 px-6 md:px-12 rounded-t-[3rem] mt-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-gold mb-4">Yummy Bites</h2>
          <p className="text-cream/80 max-w-sm">
            Handcrafted delights made with love. Taste you can trust, straight from our bakery to your heart.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-cream/80">
            <li><a href="#featured" className="hover:text-gold transition-colors">Menu</a></li>
            <li><a href="#story" className="hover:text-gold transition-colors">Our Story</a></li>
            <li><a href="#visit" className="hover:text-gold transition-colors">Visit Us</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4">Contact</h3>
          <ul className="space-y-2 text-cream/80">
            <li>Sweet Street, Dessert City</li>
            <li>+91 6376240115</li>
            <li>hello@yummybites.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 mt-12 pt-8 text-center text-cream/50 text-sm">
        © {new Date().getFullYear()} Yummy Bites Nutriment. All rights reserved.
      </div>
    </footer>
  );
}
`);

write(path.join(frontendDir, 'src', 'sections', 'Hero.jsx'), `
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
            className="text-lg md:text-xl text-choco/80 mb-8 max-w-lg mx-auto md:mx-0"
          >
            Experience the magic of Pixar-quality desserts. Freshly baked, crafted with love, and ready to melt in your mouth.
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
            src="https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?q=80&w=800&auto=format&fit=crop" 
            alt="Delicious Cupcake" 
            className="absolute top-10 right-0 w-64 h-64 object-cover rounded-[3rem] shadow-2xl rotate-6 border-4 border-white"
          />
          <motion.img 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=800&auto=format&fit=crop" 
            alt="Chocolate Cake" 
            className="absolute bottom-10 left-10 w-72 h-72 object-cover rounded-[3rem] shadow-2xl -rotate-6 border-4 border-white"
          />
        </motion.div>
      </div>
    </section>
  );
}
`);

write(path.join(frontendDir, 'src', 'sections', 'FeaturedProducts.jsx'), `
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
`);

write(path.join(frontendDir, 'src', 'sections', 'Story.jsx'), `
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
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000&auto=format&fit=crop" 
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
`);

write(path.join(frontendDir, 'src', 'pages', 'Home.jsx'), `
import Hero from '../sections/Hero';
import FeaturedProducts from '../sections/FeaturedProducts';
import Story from '../sections/Story';

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Story />
    </>
  );
}
`);
