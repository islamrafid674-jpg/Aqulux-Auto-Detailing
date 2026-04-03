import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-surface border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-3 group inline-flex">
              <img src="https://i.imgur.com/aaOZSA1.png" alt="Aqulux Logo" className="h-16 w-auto object-contain group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              Professional-grade detailing, paint correction, and ceramic coating services in Kansas City. Certified installers delivering flawless results.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-background transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-background transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-bold mb-2 text-lg">Specialized Services</h3>
            <Link to="/services/paint-correction" className="text-gray-400 hover:text-primary text-sm font-light transition-colors">Paint Correction</Link>
            <Link to="/services/ceramic-coating" className="text-gray-400 hover:text-primary text-sm font-light transition-colors">Ceramic Coating</Link>
            <Link to="/services" className="text-gray-400 hover:text-primary text-sm font-light transition-colors">Interior Detailing</Link>
            <Link to="/services" className="text-gray-400 hover:text-primary text-sm font-light transition-colors">Exterior Detailing</Link>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-bold mb-2 text-lg">Company</h3>
            <Link to="/about" className="text-gray-400 hover:text-primary text-sm font-light transition-colors">About Us</Link>
            <Link to="/gallery" className="text-gray-400 hover:text-primary text-sm font-light transition-colors">Gallery</Link>
            <Link to="/policies" className="text-gray-400 hover:text-primary text-sm font-light transition-colors">Policies & Terms</Link>
            <Link to="/book" className="text-gray-400 hover:text-primary text-sm font-light transition-colors">Request Quote</Link>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-bold mb-2 text-lg">Contact</h3>
            <a href="tel:913-605-3708" className="flex items-center gap-3 text-gray-400 hover:text-primary text-sm font-light transition-colors">
              <Phone className="w-5 h-5 text-primary" />
              913-605-3708
            </a>
            <a href="mailto:aquluxautodetailing@gmail.com" className="flex items-center gap-3 text-gray-400 hover:text-primary text-sm font-light transition-colors">
              <Mail className="w-5 h-5 text-primary" />
              aquluxautodetailing@gmail.com
            </a>
            <div className="flex items-start gap-3 text-gray-400 text-sm font-light">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span>Mobile Service<br/>Kansas City & Surrounding Areas</span>
            </div>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm font-light">
            &copy; {new Date().getFullYear()} Aqulux Auto Detailing. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500 font-light">
            <span>Certified Ceramic Installers</span>
            <span className="w-1 h-1 rounded-full bg-primary mx-2"></span>
            <span>Fully Insured</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
