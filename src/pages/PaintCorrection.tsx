import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles, CheckCircle2, ArrowRight, ShieldAlert, Clock, Info } from 'lucide-react';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';

export function PaintCorrection() {
  return (
    <div className="flex flex-col min-h-screen pt-24">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=2000" 
            alt="Paint Correction Process" 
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
            <Sparkles className="w-4 h-4 text-primary" />
            Specialty Service
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-6 leading-[1.1]"
          >
            Paint <span className="text-gradient-primary">Correction</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-light"
          >
            Permanently remove swirl marks, scratches, and oxidation to reveal a flawless, mirror-like finish.
          </motion.p>
        </div>
      </section>

      {/* What is Paint Correction */}
      <section className="py-20 bg-surface relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8">What is Paint Correction?</h2>
              <div className="space-y-6 text-lg text-gray-400 font-light leading-relaxed">
                <p>
                  Paint correction is the mechanical leveling of clear coat or paint to remove defects. This is not a "buff and wax" that simply hides scratches temporarily.
                </p>
                <p>
                  Using specialized machine polishers, pads, and abrasive compounds, we safely remove a microscopic layer of clear coat to permanently eliminate swirl marks, light scratches, water spots, and oxidation.
                </p>
                <p>
                  The result is a surface that reflects light perfectly, creating a deep, wet-looking gloss that makes your vehicle look better than the day it left the showroom.
                </p>
              </div>
              
              <div className="mt-10 p-6 rounded-2xl bg-primary/5 border border-primary/20 flex gap-4">
                <Info className="w-6 h-6 text-primary shrink-0" />
                <p className="text-sm text-gray-300">
                  <strong className="text-white font-semibold">Note:</strong> Paint correction removes clear coat. We measure paint thickness before beginning to ensure it is safe to correct. Deep scratches that catch your fingernail cannot be fully removed safely.
                </p>
              </div>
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

      {/* Packages */}
      <section className="py-32 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Correction Levels</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">Choose the level of perfection your vehicle needs.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* 1-Step */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel glass-panel-hover rounded-3xl p-10 relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gray-500 to-gray-400" />
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-3xl font-bold mb-2">1-Step Enhancement</h3>
                  <p className="text-gray-400 text-lg font-light">Removes 50-60% of defects</p>
                </div>
                <div className="text-right">
                  <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold block mb-1">Starting at</span>
                  <span className="text-4xl font-bold text-white">$400</span>
                </div>
              </div>
              
              <p className="text-gray-300 mb-8 leading-relaxed font-light">
                A single stage of machine polishing designed to enhance gloss and remove light swirl marks and oxidation. Perfect for newer vehicles or those looking for a significant boost in shine without chasing perfection.
              </p>
              
              <div className="flex items-center gap-4 mb-8 text-sm text-gray-400 bg-white/5 p-4 rounded-xl">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>4-6 Hours</span>
                </div>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                <h4 className="font-semibold text-white mb-4">Includes:</h4>
                {[
                  'Thorough exterior wash',
                  'Chemical iron decontamination',
                  'Clay bar treatment',
                  'Single-stage machine polish',
                  '6-month sealant applied (Ceramic coating recommended)'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
              
              <Link to="/book?service=paint-correction-1-step" className="w-full py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-colors text-center">
                Select Package
              </Link>
            </motion.div>

            {/* 2-Step */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-panel glass-panel-hover rounded-3xl p-10 relative overflow-hidden flex flex-col border-primary/30"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary-hover" />
              <div className="absolute top-6 right-6 bg-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full border border-primary/30 uppercase tracking-wider">
                Most Popular
              </div>
              
              <div className="flex justify-between items-start mb-8 mt-4">
                <div>
                  <h3 className="text-3xl font-bold mb-2">2-Step Correction</h3>
                  <p className="text-gray-400 text-lg font-light">Removes 80-90% of defects</p>
                </div>
                <div className="text-right">
                  <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold block mb-1">Starting at</span>
                  <span className="text-4xl font-bold text-white">$700</span>
                </div>
              </div>
              
              <p className="text-gray-300 mb-8 leading-relaxed font-light">
                A heavy compounding stage to remove deep swirls and scratches, followed by a finishing polish to refine the finish and maximize gloss. Recommended for vehicles with moderate to heavy defects.
              </p>
              
              <div className="flex items-center gap-4 mb-8 text-sm text-gray-400 bg-white/5 p-4 rounded-xl">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>8-12 Hours</span>
                </div>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                <h4 className="font-semibold text-white mb-4">Includes:</h4>
                {[
                  'Thorough exterior wash',
                  'Chemical iron decontamination',
                  'Clay bar treatment',
                  'Heavy compounding stage',
                  'Refining polishing stage',
                  '6-month sealant applied (Ceramic coating highly recommended)'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
              
              <Link to="/book?service=paint-correction-2-step" className="w-full py-4 rounded-xl bg-primary text-background font-bold hover:bg-primary-hover transition-colors text-center glow-effect">
                Select Package
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Warning/Education */}
      <section className="py-20 bg-surface border-y border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ShieldAlert className="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-6">Why Ceramic Coating is Essential After Correction</h2>
          <p className="text-lg text-gray-400 font-light leading-relaxed mb-8">
            Paint correction leaves your clear coat completely bare and vulnerable. Without proper protection, the flawless finish we just created will quickly degrade from UV rays, bird droppings, and improper washing. We highly recommend pairing any paint correction service with a Ceramic Coating for long-lasting protection.
          </p>
          <Link to="/services/ceramic-coating" className="inline-flex items-center gap-3 text-primary hover:text-primary-hover font-medium transition-colors text-lg">
            Learn about Ceramic Coatings <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
