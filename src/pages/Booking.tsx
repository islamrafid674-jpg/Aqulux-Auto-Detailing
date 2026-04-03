import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Upload, Send, CheckCircle2, Calendar, X } from 'lucide-react';

export function Booking() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles].slice(0, 5)); // Limit to 5 files
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  if (isSubmitted) {
    return (
      <div className="pt-32 pb-20 min-h-[80vh] flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto px-4 text-center glass-panel p-12 rounded-3xl"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-primary/20"
          >
            <CheckCircle2 className="w-12 h-12 text-primary" />
          </motion.div>
          <h1 className="text-3xl font-bold mb-4">Quote Request Sent!</h1>
          <p className="text-gray-400 mb-8 font-light leading-relaxed">
            Thank you for choosing Aqulux Auto Detailing. We've received your request and will contact you shortly with a custom quote and available dates.
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            className="px-8 py-4 rounded-xl bg-primary text-background font-bold hover:bg-primary-hover transition-colors w-full"
          >
            Return Home
          </button>
        </motion.div>
      </div>
    );
  }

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
            <Calendar className="w-4 h-4 text-primary" />
            Booking
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-black tracking-tighter mb-6"
          >
            Request a <span className="text-gradient-primary">Quote</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-2xl text-gray-400 max-w-2xl mx-auto font-light"
          >
            Fill out the form below to receive a custom quote. Pricing varies based on vehicle size and condition.
          </motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.form 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            onSubmit={handleSubmit} 
            className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden"
          >
            {isSubmitting && (
              <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
              </div>
            )}
            
            {/* Contact Info */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm border border-primary/20">1</span>
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Full Name *</label>
                  <input required type="text" className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary focus:bg-background transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number *</label>
                  <input required type="tel" className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary focus:bg-background transition-all" placeholder="(913) 555-0123" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-400 mb-2">Email Address *</label>
                  <input required type="email" className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary focus:bg-background transition-all" placeholder="john@example.com" />
                </div>
              </div>
            </div>

            {/* Vehicle Info */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm border border-primary/20">2</span>
                Vehicle Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Year, Make, Model *</label>
                  <input required type="text" className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary focus:bg-background transition-all" placeholder="e.g. 2022 Porsche 911" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Vehicle Type *</label>
                  <select required className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary focus:bg-background transition-all appearance-none">
                    <option value="">Select type...</option>
                    <option value="sedan">Sedan / Coupe</option>
                    <option value="suv">Mid-size SUV / Crossover</option>
                    <option value="truck">Truck / Large SUV</option>
                    <option value="van">Minivan / Van</option>
                    <option value="other">Other (Boat, RV, Motorcycle)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm border border-primary/20">3</span>
                Services Requested
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Paint Correction (1-Step)',
                  'Paint Correction (2-Step)',
                  'Ceramic Coating (3-Year)',
                  'Ceramic Coating (5+ Year)',
                  'Full Detail Deep Clean',
                  'Interior Reset',
                  'Exterior Wash & Protect'
                ].map((service) => (
                  <label key={service} className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-background/30 cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all group">
                    <input type="checkbox" className="w-5 h-5 rounded border-white/20 text-primary focus:ring-primary focus:ring-offset-background bg-background" />
                    <span className="text-sm font-medium group-hover:text-white transition-colors">{service}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Condition & Photos */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm border border-primary/20">4</span>
                Condition & Photos
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Describe the current condition (stains, pet hair, scratches, etc.)</label>
                  <textarea rows={4} className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary focus:bg-background transition-all resize-none" placeholder="Please provide any details that might affect pricing..."></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Upload Photos (Optional but recommended for accurate quotes)</label>
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-white/10 rounded-2xl p-10 text-center hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer bg-background/30 group mb-4"
                  >
                    <Upload className="w-10 h-10 text-gray-500 group-hover:text-primary mx-auto mb-4 transition-colors" />
                    <p className="text-sm text-gray-300 mb-2 font-medium">Click to upload or drag and drop</p>
                    <p className="text-xs text-gray-500">PNG, JPG up to 10MB (Max 5 photos)</p>
                    <input 
                      ref={fileInputRef}
                      type="file" 
                      multiple 
                      accept="image/*" 
                      className="hidden" 
                      onChange={handleFileChange}
                    />
                  </div>

                  {/* File Preview */}
                  {files.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {files.map((file, index) => (
                        <div key={index} className="relative group rounded-xl overflow-hidden bg-surface border border-white/10 aspect-square">
                          <img 
                            src={URL.createObjectURL(file)} 
                            alt={`Upload preview ${index + 1}`} 
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button 
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeFile(index);
                              }}
                              className="p-2 bg-red-500/80 text-white rounded-full hover:bg-red-500 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-5 rounded-xl bg-primary text-background font-bold text-lg hover:bg-primary-hover transition-colors glow-effect flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending Request...' : 'Submit Quote Request'} 
              {!isSubmitting && <Send className="w-5 h-5" />}
            </button>
            <p className="text-center text-sm text-gray-500 mt-6 font-light">
              By submitting this form, you agree to our <a href="/policies" className="text-primary hover:underline">Booking Policies</a>.
            </p>
          </motion.form>
        </div>
      </section>
    </div>
  );
}
