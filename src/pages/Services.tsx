import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles, Shield, Droplets, Car, ArrowRight, CheckCircle2 } from 'lucide-react';

export function Services() {
  const services = [
    {
      id: 'paint-correction',
      title: 'Paint Correction',
      icon: <Sparkles className="w-8 h-8 text-primary" />,
      shortDesc: 'Remove swirls, scratches, and oxidation. Restore mirror-like gloss.',
      price: 'Starting at $400',
      link: '/services/paint-correction',
      image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1000'
    },
    {
      id: 'ceramic-coating',
      title: 'Ceramic Coating',
      icon: <Shield className="w-8 h-8 text-primary" />,
      shortDesc: 'Long-term protection, hydrophobic finish, and extreme gloss enhancement.',
      price: 'Starting at $695',
      link: '/services/ceramic-coating',
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000'
    }
  ];

  const fullPackages = [
    {
      title: 'Full Reset',
      time: '2hr 30m',
      price: '$275.00',
      desc: 'Standard Interior Detail plus full Exterior Detail. Best for regularly maintained vehicles.',
      image: 'https://surfnshine.com/wp-content/uploads/2024/02/car-detailing-1024x576.jpg',
      pricing: [
        { type: 'Sedan', price: '$275.00' },
        { type: 'Convertible', price: '$295.00' },
        { type: 'SUV', price: '$295.00' },
        { type: 'Minivan', price: '$315.00' },
        { type: 'Pick-up', price: '$315.00' },
        { type: 'Van', price: '$345.00' }
      ]
    },
    {
      title: 'Full Detail Deep Clean',
      time: '3hr 30m',
      price: '$345.00',
      desc: 'Deep Interior Cleaning with stain treatment and extraction plus full Exterior Detail.',
      image: 'https://cdn.shopify.com/s/files/1/0797/2968/8869/files/ROuxmtrwMpGAtaOSA5bmGOWdH8fcDipRjm9a6MSu.png?v=1708952008&width=1620&height=1080',
      pricing: [
        { type: 'Sedan', price: '$345.00' },
        { type: 'Convertible', price: '$375.00' },
        { type: 'SUV', price: '$375.00' },
        { type: 'Minivan', price: '$395.00' },
        { type: 'Pick-up', price: '$395.00' },
        { type: 'Van', price: '$425.00' }
      ]
    },
    {
      title: 'Full Detail Heavy Condition',
      time: '4hr 30m',
      price: '$425.00',
      desc: 'For heavily neglected vehicles with heavy stains, trash, pet hair, or odors. Requires additional labor and equipment.',
      image: 'https://content.jdmagicbox.com/v2/comp/lucknow/w7/0522px522.x522.250429104506.v9w7/catalogue/car-18-alamnagar-lucknow-car-washing-services-0b0q9v1jdu-250.jpg',
      pricing: [
        { type: 'Sedan', price: '$425.00' },
        { type: 'Hatchback', price: '$450.00' },
        { type: 'SUV', price: '$450.00' },
        { type: 'Minivan', price: '$475.00' },
        { type: 'Pick-up', price: '$475.00' },
        { type: 'Van', price: '$525.00' }
      ]
    }
  ];

  const interiorPackages = [
    {
      title: 'Interior Reset',
      time: '1hr 30m',
      price: '$175.00',
      desc: 'Full vacuum, steam cleaning and sanitizing of all interior plastics, panels, seats, cup holders, high-touch areas and interior windows. *No heavy stains, pet hair, or odor treatment included*',
      image: 'https://images.squarespace-cdn.com/content/v1/67ca4298c2d9af4771c0a97b/7ef5eca1-66d1-4b0f-8643-ec55d7e89278/7J8A8775.jpg?format=2500w',
      pricing: [
        { type: 'Sedan', price: '$175.00' },
        { type: 'Convertible', price: '$185.00' },
        { type: 'SUV', price: '$185.00' },
        { type: 'Minivan', price: '$195.00' },
        { type: 'Pick-up', price: '$195.00' },
        { type: 'Van', price: '$215.00' }
      ]
    },
    {
      title: 'Deep Interior Cleaning',
      time: '2hr 30m',
      price: '$245.00',
      desc: 'Includes everything in the Standard Interior Detail plus shampoo and hot-water extraction of carpets and seats, stain treatment, and extra time on problematic areas.',
      image: 'https://img.freepik.com/premium-photo/professional-dry-cleaning-car-interior-with-vacuum-cleaner_266732-7453.jpg',
      pricing: [
        { type: 'Sedan', price: '$245.00' },
        { type: 'Convertible', price: '$265.00' },
        { type: 'SUV', price: '$265.00' },
        { type: 'Minivan', price: '$285.00' },
        { type: 'Pick-up', price: '$285.00' },
        { type: 'Hatchback', price: '$315.00' }
      ]
    }
  ];

  const exteriorPackages = [
    {
      title: 'Exterior Wash & Protect',
      time: '1hr',
      price: '$125.00',
      desc: 'Foam bath & hand wash, thorough rinse to remove dirt, salt, and grime, wheels & tires cleaned, tire shine applied evenly, exterior windows cleaned, door jam wipe-down, spray wax applied for shine and short-term protection, careful towel + air dry.',
      image: 'https://www.orenmart.com/_next/image?url=https://orenmart.sgp1.digitaloceanspaces.com/product/83a63f62-d18a-4e33-9972-15c26b29c528.jpg&w=256&q=75',
      pricing: [
        { type: 'Sedan', price: '$125.00' },
        { type: 'Convertible', price: '$135.00' },
        { type: 'SUV', price: '$145.00' },
        { type: 'Pick-up', price: '$145.00' },
        { type: 'Minivan', price: '$165.00' },
        { type: 'Van', price: '$185.00' }
      ]
    },
    {
      title: 'Exterior Deep Clean & Protect',
      time: '1hr 30m',
      price: '$175.00',
      desc: 'Everything from basic package PLUS clay mitt treatment to remove embedded contaminants (road film, brake dust, salt, fallout), deeper wheel & tire decontamination, enhanced wash process for neglected areas, trim & plastic refresh as needed, spray wax applied after decontamination for better bonding, extended final inspection & finish.',
      image: 'https://i5.walmartimages.com/seo/Auto-Car-Wash-Magic-Clay-Bar-Mitt-Gloves-Microfiber-Sponge-Pad-Clay-Cloth-Towel_b013a396-6857-4f1d-8c80-a71f4b3396c3.b7a7529598d2c441d9d8f0aa225ff747.jpeg',
      pricing: [
        { type: 'Sedan', price: '$175.00' },
        { type: 'Convertible', price: '$185.00' },
        { type: 'SUV', price: '$195.00' },
        { type: 'Pick-up', price: '$195.00' },
        { type: 'Minivan', price: '$225.00' },
        { type: 'Van', price: '$250.00' }
      ]
    }
  ];

  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="relative bg-surface border-b border-white/5 py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black mb-6 tracking-tighter"
          >
            Our <span className="text-gradient-primary">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl text-gray-400 max-w-2xl mx-auto font-light"
          >
            From comprehensive detailing packages to professional-grade paint correction and ceramic coatings.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        
        {/* High-Ticket Services */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
              <Sparkles className="w-7 h-7 text-primary" />
            </div>
            <h2 className="text-4xl font-bold">Specialty Services</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div key={service.id} className="glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col group">
                <div className="h-72 overflow-hidden relative image-vignette">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                </div>
                <div className="p-10 flex-1 flex flex-col relative bg-surface">
                  <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-px" />
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-3xl font-bold">{service.title}</h3>
                    {service.icon}
                  </div>
                  <p className="text-gray-400 mb-8 flex-1 text-lg font-light leading-relaxed">{service.shortDesc}</p>
                  <div className="flex items-center justify-between mt-auto pt-8 border-t border-white/5">
                    <span className="text-xl font-medium text-white">{service.price}</span>
                    <Link to={service.link} className="flex items-center gap-2 text-primary hover:text-primary-hover font-medium transition-colors group/link">
                      View Details <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Full Detail Packages */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
              <Car className="w-7 h-7 text-primary" />
            </div>
            <h2 className="text-4xl font-bold">Full Detail Packages</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {fullPackages.map((pkg, i) => (
              <div key={i} className="glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col group">
                <div className="h-48 overflow-hidden relative">
                  <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                </div>
                <div className="p-8 flex-1 flex flex-col bg-surface">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold">{pkg.title}</h3>
                  </div>
                  <div className="text-primary font-bold text-xl mb-4">{pkg.price}</div>
                  <div className="text-sm text-gray-500 mb-6 flex items-center gap-2 font-medium">
                    <span>⏱ {pkg.time}</span>
                  </div>
                  <p className="text-gray-400 text-base mb-8 flex-1 font-light leading-relaxed">{pkg.desc}</p>
                  
                  <div className="bg-background/50 rounded-xl p-5 border border-white/5 mb-6">
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">Pricing by Vehicle Type</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {pkg.pricing.map((p, j) => (
                        <div key={j}>
                          <div className="text-xs text-gray-500 mb-1">{p.type}</div>
                          <div className="text-sm font-medium text-white">{p.price}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link to="/book" className="w-full py-4 rounded-xl bg-white/5 hover:bg-white/10 text-center font-medium transition-colors mt-auto border border-white/5 hover:border-white/10">
                    Request Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Interior Detailing */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-12">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <Droplets className="w-7 h-7 text-primary" />
              </div>
              <h2 className="text-4xl font-bold">Interior Detailing</h2>
            </div>
            
            <div className="space-y-8">
              {interiorPackages.map((pkg, i) => (
                <div key={i} className="glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col sm:flex-row group">
                  <div className="sm:w-2/5 h-48 sm:h-auto relative overflow-hidden">
                    <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-surface to-transparent sm:from-transparent sm:to-surface/50" />
                  </div>
                  <div className="p-8 sm:w-3/5 bg-surface">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold">{pkg.title}</h3>
                    </div>
                    <div className="text-primary font-bold text-lg mb-2">{pkg.price}</div>
                    <div className="text-sm text-gray-500 mb-4 font-medium">⏱ {pkg.time}</div>
                    <p className="text-gray-400 text-sm mb-6 font-light leading-relaxed">{pkg.desc}</p>
                    
                    <div className="bg-background/50 rounded-xl p-5 border border-white/5">
                      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">Pricing by Vehicle Type</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {pkg.pricing.map((p, j) => (
                          <div key={j}>
                            <div className="text-xs text-gray-500 mb-1">{p.type}</div>
                            <div className="text-sm font-medium text-white">{p.price}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Exterior Detailing */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-12">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <Sparkles className="w-7 h-7 text-primary" />
              </div>
              <h2 className="text-4xl font-bold">Exterior Detailing</h2>
            </div>
            
            <div className="space-y-8">
              {exteriorPackages.map((pkg, i) => (
                <div key={i} className="glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col sm:flex-row group">
                  <div className="sm:w-2/5 h-48 sm:h-auto relative overflow-hidden">
                    <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-surface to-transparent sm:from-transparent sm:to-surface/50" />
                  </div>
                  <div className="p-8 sm:w-3/5 bg-surface">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold">{pkg.title}</h3>
                    </div>
                    <div className="text-primary font-bold text-lg mb-2">{pkg.price}</div>
                    <div className="text-sm text-gray-500 mb-4 font-medium">⏱ {pkg.time}</div>
                    <p className="text-gray-400 text-sm mb-6 font-light leading-relaxed">{pkg.desc}</p>
                    
                    <div className="bg-background/50 rounded-xl p-5 border border-white/5">
                      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">Pricing by Vehicle Type</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {pkg.pricing.map((p, j) => (
                          <div key={j}>
                            <div className="text-xs text-gray-500 mb-1">{p.type}</div>
                            <div className="text-sm font-medium text-white">{p.price}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
