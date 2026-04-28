import { motion } from 'framer-motion';
import { MapPin, Clock, Phone } from 'lucide-react';

export default function Location() {
  return (
    <section id="visit" className="py-24 px-6 md:px-12 bg-cream">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-choco mb-6 font-serif">Visit Our Bakery</h2>
          <p className="text-choco/70 max-w-2xl mx-auto text-lg">
            Experience the magic in person. Pick up your favorite treats fresh from the oven or sit and enjoy the aroma.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center bg-white rounded-3xl overflow-hidden shadow-xl">
          
          <div className="p-10 md:p-14 flex flex-col justify-center h-full">
            <h3 className="text-3xl font-bold text-choco mb-8 font-serif">We're Here for You</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-gold w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-choco mb-2">Location</h4>
                  <p className="text-choco/70 leading-relaxed">
                    Nutriment Yummy Bites<br />
                    Jodhpur, Rajasthan
                  </p>
                  <a 
                    href="https://share.google/ILg230RhRQmSneUYG" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-block mt-3 text-gold font-bold hover:text-choco transition-colors"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="text-gold w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-choco mb-2">Opening Hours</h4>
                  <p className="text-choco/70 leading-relaxed">
                    Monday - Saturday: 9:00 AM - 9:00 PM<br />
                    Sunday: 10:00 AM - 8:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="text-gold w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-choco mb-2">Contact Us</h4>
                  <p className="text-choco/70 leading-relaxed">
                    +91 6376240115<br />
                    hello@yummybites.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[400px] lg:h-full w-full relative min-h-[400px]">
            <iframe 
              src="https://maps.google.com/maps?q=Nutriment+Yummy+Bites&t=&z=14&ie=UTF8&iwloc=&output=embed" 
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Yummy Bites Location"
            ></iframe>
          </div>
          
        </div>
      </div>
    </section>
  );
}
