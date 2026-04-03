import { motion } from 'motion/react';
import { ShieldAlert, CloudRain, Clock, CreditCard, FileText } from 'lucide-react';

export function Policies() {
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
            <FileText className="w-4 h-4 text-primary" />
            Terms & Conditions
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-black tracking-tighter mb-6"
          >
            Our <span className="text-gradient-primary">Policies</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-2xl text-gray-400 max-w-2xl mx-auto font-light"
          >
            Please review our booking terms, weather policies, and service conditions.
          </motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 md:p-10 rounded-3xl"
            >
              <div className="flex items-center gap-5 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <ShieldAlert className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Condition-Based Pricing</h2>
              </div>
              <div className="space-y-4 text-gray-400 leading-relaxed font-light text-lg">
                <p>
                  All prices listed on our website and provided in initial quotes are <strong className="text-white font-medium">starting prices</strong> based on vehicles in average condition.
                </p>
                <p>
                  Vehicles requiring excessive cleaning due to heavy stains, excessive pet hair, mold, biohazards, or extreme neglect will be subject to additional charges. We will always inspect the vehicle and confirm the final price with you before beginning any work.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-panel p-8 md:p-10 rounded-3xl"
            >
              <div className="flex items-center gap-5 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <CloudRain className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Weather Policy</h2>
              </div>
              <div className="space-y-4 text-gray-400 leading-relaxed font-light text-lg">
                <p>
                  As a mobile detailing service, our ability to perform exterior services and certain interior services is dependent on weather conditions.
                </p>
                <p>
                  In the event of rain, extreme heat, freezing temperatures, or high winds, we may need to reschedule your appointment. If you have a covered garage with sufficient space and lighting, we may still be able to complete the service. We will contact you as soon as possible if weather threatens your appointment.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-8 md:p-10 rounded-3xl"
            >
              <div className="flex items-center gap-5 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Clock className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Cancellations & Rescheduling</h2>
              </div>
              <div className="space-y-4 text-gray-400 leading-relaxed font-light text-lg">
                <p>
                  We require a minimum of <strong className="text-white font-medium">48 hours notice</strong> for cancellations or rescheduling.
                </p>
                <p>
                  Cancellations made less than 48 hours before the scheduled appointment may be subject to a cancellation fee of 20% of the quoted service price. No-shows will be charged 50% of the service price and may require a non-refundable deposit for future bookings.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass-panel p-8 md:p-10 rounded-3xl"
            >
              <div className="flex items-center gap-5 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <CreditCard className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Payment Terms</h2>
              </div>
              <div className="space-y-4 text-gray-400 leading-relaxed font-light text-lg">
                <p>
                  Payment is due in full upon completion of the service. We accept cash, all major credit cards, and select digital payment methods.
                </p>
                <p>
                  For high-ticket services such as Ceramic Coatings or extensive Paint Correction, a non-refundable deposit may be required to secure your booking date.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
