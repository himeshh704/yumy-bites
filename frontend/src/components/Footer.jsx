export default function Footer() {
  return (
    <footer className="bg-choco text-cream py-12 px-6 md:px-12 rounded-t-[3rem] mt-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div>
          <img src="/logo.jpg" alt="Yummy Bites Logo" className="h-16 w-auto object-contain mb-4 rounded-xl shadow-lg" />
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
      <div className="border-t border-cream/10 mt-12 pt-8 flex flex-col items-center gap-2 text-cream/50 text-sm">
        <p>© {new Date().getFullYear()} Yummy Bites Nutriment. All rights reserved.</p>
        <p className="text-gold font-medium tracking-wide">Website made by Veerx Ad Agency!</p>
      </div>
    </footer>
  );
}