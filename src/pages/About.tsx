import { motion } from 'motion/react';
import { Shield, Award, MapPin, Star, CheckCircle2 } from 'lucide-react';

export function About() {
  return (
    <div className="flex flex-col min-h-screen pt-24">
      {/* Header */}
      <section className="relative py-32 overflow-hidden bg-surface border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm font-medium mb-6 backdrop-blur-md shadow-lg"
          >
            <Star className="w-4 h-4 text-primary" />
            Our Story
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-black tracking-tighter mb-6"
          >
            About <span className="text-gradient-primary">Aqulux</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-2xl text-gray-400 max-w-2xl mx-auto font-light"
          >
            Kansas City's premier mobile detailing specialists.
          </motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-50" />
              <div className="relative rounded-3xl overflow-hidden glass-panel p-2">
                <img 
                  src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=1000" 
                  alt="Professional detailing" 
                  className="w-full h-auto rounded-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6">Aqulux Auto Detailing</h2>
              <div className="space-y-6 text-lg text-gray-400 font-light leading-relaxed mb-10">
                <p>
                  Aqulux Auto Detailing is a locally owned mobile detailing service serving Kansas City and surrounding areas. We specialize in high-quality interior and exterior detailing using professional tools, steam cleaning, and safe detailing methods to restore and protect your vehicle. Our team focuses on attention to detail, honest pricing, and consistent results. Whether you need a deep interior reset or full vehicle detail, we come directly to your driveway or garage and handle everything on-site. We take pride in our work and treat every vehicle as if it were our own.
                </p>
                <div className="pt-4 border-t border-white/10 mt-8">
                  <p className="text-white font-medium">+1 (913) 605-3708</p>
                  <p className="text-white font-medium">aquluxautodetailing@gmail.com</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="glass-panel p-6 rounded-2xl"
                >
                  <Shield className="w-8 h-8 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-2">Certified Installers</h3>
                  <p className="text-sm text-gray-400 font-light">Factory trained and certified in professional-grade ceramic coating application.</p>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="glass-panel p-6 rounded-2xl"
                >
                  <Award className="w-8 h-8 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-2">Premium Products</h3>
                  <p className="text-sm text-gray-400 font-light">We exclusively use industry-leading compounds, polishes, and coatings.</p>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="glass-panel p-6 rounded-2xl sm:col-span-2"
                >
                  <MapPin className="w-8 h-8 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-2">Mobile Convenience</h3>
                  <p className="text-sm text-gray-400 font-light">Fully equipped mobile unit bringing the detailing studio directly to your driveway anywhere in the Kansas City metro area.</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-surface border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-gray-400 font-light text-lg">What drives us to deliver perfection.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Quality Over Quantity', desc: 'We limit our bookings to ensure every vehicle receives the time and attention it deserves.' },
              { title: 'Continuous Education', desc: 'We constantly test new products and techniques to stay at the forefront of the detailing industry.' },
              { title: 'Transparent Communication', desc: 'No hidden fees or unrealistic promises. We set clear expectations and exceed them.' }
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass-panel p-8 rounded-3xl"
              >
                <CheckCircle2 className="w-10 h-10 text-primary mb-6" />
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-gray-400 font-light leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
