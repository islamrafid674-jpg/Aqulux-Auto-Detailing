import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, CheckCircle2, ArrowRight, Droplets, Sparkles, Clock } from 'lucide-react';

export function CeramicCoating() {
  return (
    <div className="flex flex-col min-h-screen pt-24">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=2000" 
            alt="Ceramic Coating Application" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm font-medium mb-8 backdrop-blur-md"
          >
            <Shield className="w-4 h-4 text-primary" />
            Specialty Service
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-6 leading-[1.1]"
          >
            Ceramic <span className="text-gradient-primary">Coating</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-light"
          >
            Professional-grade nano-ceramic protection for years of extreme gloss, chemical resistance, and hydrophobic self-cleaning properties.
          </motion.p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-surface relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Beyond Traditional Wax</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">Why ceramic coating is the ultimate investment for your vehicle's exterior.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: <Shield className="w-8 h-8 text-primary" />,
                title: 'Unmatched Protection',
                desc: 'Creates a semi-permanent bond with your clear coat, providing a sacrificial layer against UV rays, bird droppings, bug splatter, and chemical etching.'
              },
              {
                icon: <Droplets className="w-8 h-8 text-primary" />,
                title: 'Extreme Hydrophobics',
                desc: 'Water beads up and rolls right off, taking dirt and grime with it. This self-cleaning effect makes maintenance washes incredibly fast and easy.'
              },
              {
                icon: <Sparkles className="w-8 h-8 text-primary" />,
                title: 'Candy-Like Gloss',
                desc: 'Enhances the depth and clarity of your paint, creating a permanent "wet look" that traditional waxes and sealants simply cannot match.'
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass-panel glass-panel-hover p-10 rounded-3xl"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 border border-primary/20">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-400 text-lg font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-32 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Coating Packages</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">All coating packages require a minimum of a 1-Step Paint Correction prior to application to ensure proper bonding and a flawless finish.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* 3-Year */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel glass-panel-hover rounded-3xl p-10 relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gray-500 to-gray-400" />
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-3xl font-bold mb-2">3-Year Coating</h3>
                  <p className="text-gray-400 text-lg font-light">Professional grade protection</p>
                </div>
                <div className="text-right">
                  <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold block mb-1">Starting at</span>
                  <span className="text-4xl font-bold text-white">$800</span>
                </div>
              </div>
              
              <p className="text-gray-300 mb-8 leading-relaxed font-light">
                A high-quality ceramic coating offering excellent durability, gloss, and hydrophobic properties. Perfect for daily drivers looking for long-term protection and easier maintenance.
              </p>
              
              <div className="flex items-center gap-4 mb-8 text-sm text-gray-400 bg-white/5 p-4 rounded-xl">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>1-2 Days (Includes Correction)</span>
                </div>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                <h4 className="font-semibold text-white mb-4">Includes:</h4>
                {[
                  '1-Step Paint Correction included',
                  'Panel wipe prep to ensure bare paint',
                  '1 layer of 3-Year Ceramic Coating on paint',
                  'Coating applied to trim and plastics',
                  'Wheel faces coated'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
              
              <Link to="/book?service=ceramic-coating-3-year" className="w-full py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-colors text-center">
                Select Package
              </Link>
            </motion.div>

            {/* 5+ Year */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-panel glass-panel-hover rounded-3xl p-10 relative overflow-hidden flex flex-col border-primary/30"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary-hover" />
              <div className="absolute top-6 right-6 bg-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full border border-primary/30 uppercase tracking-wider">
                Ultimate Protection
              </div>
              
              <div className="flex justify-between items-start mb-8 mt-4">
                <div>
                  <h3 className="text-3xl font-bold mb-2">5+ Year Coating</h3>
                  <p className="text-gray-400 text-lg font-light">Maximum durability & gloss</p>
                </div>
                <div className="text-right">
                  <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold block mb-1">Starting at</span>
                  <span className="text-4xl font-bold text-white">$1,200</span>
                </div>
              </div>
              
              <p className="text-gray-300 mb-8 leading-relaxed font-light">
                Our flagship coating service. A thicker, more durable coating that provides maximum chemical resistance, extreme gloss, and the longest-lasting protection available.
              </p>
              
              <div className="flex items-center gap-4 mb-8 text-sm text-gray-400 bg-white/5 p-4 rounded-xl">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>2-3 Days (Includes Correction)</span>
                </div>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                <h4 className="font-semibold text-white mb-4">Includes:</h4>
                {[
                  '1-Step Paint Correction included (2-Step recommended)',
                  'Panel wipe prep to ensure bare paint',
                  '1 layer of 5+ Year Ceramic Coating on paint',
                  'Coating applied to trim and plastics',
                  'Wheel faces & barrels coated',
                  'Glass coating applied to windshield'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
              
              <Link to="/book?service=ceramic-coating-5-year" className="w-full py-4 rounded-xl bg-primary text-background font-bold hover:bg-primary-hover transition-colors text-center glow-effect">
                Select Package
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
