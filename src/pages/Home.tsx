import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, Sparkles, Droplets, CheckCircle2, Star, ArrowRight, Car } from 'lucide-react';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';

export function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden min-h-[85vh] flex items-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://cdn.prod.website-files.com/609c6deb9a31505bb1c7fa39/613e67a4c50d3c26936729a7_IMG_1858-Enhanced-2-Edit.jpg" 
            alt="Luxury car detailing" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 border border-white/20 text-white text-sm font-medium mb-8 backdrop-blur-md shadow-lg"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            Kansas City's Premier Mobile Detailer
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-6 leading-[1.1] drop-shadow-2xl text-white"
            style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}
          >
            Certified Ceramic Coating & <br className="hidden md:block" />
            <span className="text-gradient-primary drop-shadow-2xl">Paint Correction</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-white max-w-3xl mb-12 font-medium drop-shadow-xl"
            style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}
          >
            Professional-grade detailing that restores, protects, and enhances your vehicle. We bring the studio to your driveway.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-start gap-6"
          >
            <Link to="/book" className="w-full sm:w-auto px-10 py-5 rounded-xl bg-primary text-background font-bold text-lg hover:bg-primary-hover transition-colors glow-effect flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
              Get a Quote <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/services" className="w-full sm:w-auto px-10 py-5 rounded-xl bg-black/40 backdrop-blur-md border border-white/20 hover:bg-black/60 font-semibold text-lg flex items-center justify-center text-white shadow-[0_0_30px_rgba(0,0,0,0.5)] transition-all">
              Explore Services
            </Link>
          </motion.div>

          {/* Trust Strip */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 pt-10 border-t border-white/20 flex flex-wrap justify-start gap-8 md:gap-20"
          >
            <div className="flex items-center gap-3 drop-shadow-lg">
              <div className="flex -space-x-1">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />)}
              </div>
              <span className="text-sm font-bold text-white tracking-wide uppercase" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>25+ 5-Star Reviews</span>
            </div>
            <div className="flex items-center gap-3 drop-shadow-lg">
              <Shield className="w-5 h-5 text-primary drop-shadow-md" />
              <span className="text-sm font-bold text-white tracking-wide uppercase" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>Certified Installers</span>
            </div>
            <div className="flex items-center gap-3 drop-shadow-lg">
              <Droplets className="w-5 h-5 text-primary drop-shadow-md" />
              <span className="text-sm font-bold text-white tracking-wide uppercase" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>Mobile Service</span>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5, repeat: Infinity, repeatType: "reverse" }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </section>

      {/* Services Preview */}
      <section className="py-32 bg-surface relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">Featured Services</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">Explore our most popular detailing packages designed to restore and protect your vehicle.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Full Reset Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link to="/services" className="group relative rounded-[2.5rem] overflow-hidden glass-panel glass-panel-hover block h-full">
                <div className="aspect-[16/10] overflow-hidden image-vignette relative">
                  <img 
                    src="https://surfnshine.com/wp-content/uploads/2024/02/car-detailing-1024x576.jpg" 
                    alt="Full Reset" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80" />
                </div>
                <div className="p-10 relative bg-surface/80 backdrop-blur-md -mt-10">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 border border-primary/20 shadow-[0_0_30px_rgba(52,182,247,0.15)] group-hover:scale-110 transition-transform duration-500">
                    <Car className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">Full Reset</h3>
                  <p className="text-gray-400 mb-8 text-lg font-light leading-relaxed">
                    Standard Interior Detail plus full Exterior Detail. Best for regularly maintained vehicles.
                  </p>
                  <span className="text-primary font-bold flex items-center gap-2 group-hover:gap-4 transition-all text-lg uppercase tracking-wider">
                    Learn more <ArrowRight className="w-5 h-5" />
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* Deep Interior Cleaning Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link to="/services" className="group relative rounded-[2.5rem] overflow-hidden glass-panel glass-panel-hover block h-full">
                <div className="aspect-[16/10] overflow-hidden image-vignette relative">
                  <img 
                    src="https://img.freepik.com/premium-photo/professional-dry-cleaning-car-interior-with-vacuum-cleaner_266732-7453.jpg" 
                    alt="Deep Interior Cleaning" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80" />
                </div>
                <div className="p-10 relative bg-surface/80 backdrop-blur-md -mt-10">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 border border-primary/20 shadow-[0_0_30px_rgba(52,182,247,0.15)] group-hover:scale-110 transition-transform duration-500">
                    <Droplets className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">Deep Interior Cleaning</h3>
                  <p className="text-gray-400 mb-8 text-lg font-light leading-relaxed">
                    Includes shampoo and hot-water extraction of carpets and seats, stain treatment, and extra time on problematic areas.
                  </p>
                  <span className="text-primary font-bold flex items-center gap-2 group-hover:gap-4 transition-all text-lg uppercase tracking-wider">
                    Learn more <ArrowRight className="w-5 h-5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Transformation Section */}
      <section className="py-32 bg-background border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8">See the Difference</h2>
              <p className="text-gray-400 mb-10 text-xl font-light leading-relaxed">
                Our multi-stage paint correction process removes years of damage, restoring clarity and depth that most owners didn't know was possible.
              </p>
              <ul className="space-y-6 mb-12">
                {[
                  'Removes swirl marks and light scratches',
                  'Eliminates water spots and oxidation',
                  'Restores deep gloss and clarity',
                  'Prepares surface for ceramic coating'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
                    <span className="text-gray-300 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/gallery" className="inline-flex items-center gap-3 text-primary hover:text-primary-hover font-medium transition-colors text-lg">
                View Full Gallery <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-50" />
              <div className="glass-panel p-2 rounded-3xl">
                <BeforeAfterSlider 
                  beforeImage="https://images.unsplash.com/photo-1552930294-6b595f4c2974?auto=format&fit=crop&q=80&w=1000"
                  afterImage="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 bg-surface relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">Our Process</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">A systematic approach to perfection.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
            <div className="hidden md:block absolute top-16 left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            
            {[
              {
                step: '01',
                title: 'Inspect & Prep',
                desc: 'Thorough decontamination wash, clay bar treatment, and paint depth measurement.'
              },
              {
                step: '02',
                title: 'Correct',
                desc: 'Machine polishing to level the clear coat, removing defects and restoring gloss.'
              },
              {
                step: '03',
                title: 'Protect',
                desc: 'Application of professional-grade ceramic coating to lock in the finish.'
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative glass-panel glass-panel-hover p-10 rounded-[2.5rem] text-center"
              >
                <div className="w-24 h-24 mx-auto bg-background rounded-3xl border border-white/10 flex items-center justify-center mb-8 relative z-10 shadow-[0_0_40px_rgba(0,0,0,0.8)]">
                  <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-blue-600">{item.step}</span>
                </div>
                <h3 className="text-3xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-400 text-lg font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden bg-black">
        <div className="absolute inset-0 bg-[url('https://totaldetailingpa.com/wp-content/uploads/2021/09/Gabe-5.jpg')] opacity-30 bg-cover bg-center" />
        <div className="absolute inset-0 bg-primary/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-4xl mx-auto px-4 text-center"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tight">Ready to Transform Your Vehicle?</h2>
          <p className="text-2xl text-gray-300 mb-12 font-light">
            Book your mobile detailing service today. We bring professional-grade results directly to you in Kansas City.
          </p>
          <Link 
            to="/book" 
            className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-xl bg-primary text-background font-bold text-xl hover:bg-primary-hover transition-colors glow-effect"
          >
            Request a Quote <ArrowRight className="w-6 h-6" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
