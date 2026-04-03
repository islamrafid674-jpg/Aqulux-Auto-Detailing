import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Policies', path: '/policies' },
  ];

  const serviceLinks = [
    { name: 'All Services', path: '/services' },
    { name: 'Paint Correction', path: '/services/paint-correction' },
    { name: 'Ceramic Coating', path: '/services/ceramic-coating' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b',
        isScrolled
          ? 'bg-background/80 backdrop-blur-2xl border-white/5 py-4 shadow-2xl'
          : 'bg-gradient-to-b from-background/80 to-transparent border-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <img src="https://i.imgur.com/aaOZSA1.png" alt="Aqulux Logo" className="h-16 md:h-20 w-auto object-contain group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-gray-300 hover:text-primary transition-colors">
              Home
            </Link>
            
            <div className="relative group">
              <button 
                className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-primary transition-colors py-2"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                Services <ChevronDown className="w-4 h-4" />
              </button>
              
              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 w-56 pt-4"
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl border border-white/10 p-2">
                      {serviceLinks.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          className="block px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                        >
                          {link.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/gallery" className="text-sm font-medium text-gray-300 hover:text-primary transition-colors">
              Gallery
            </Link>
            <Link to="/about" className="text-sm font-medium text-gray-300 hover:text-primary transition-colors">
              About
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <a href="tel:913-605-3708" className="text-sm font-medium text-gray-300 hover:text-primary transition-colors">
              913-605-3708
            </a>
            <Link
              to="/book"
              className="px-6 py-2.5 rounded-full bg-white text-background font-bold text-sm hover:bg-primary hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(52,182,247,0.3)]"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-300 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden fixed inset-0 top-[80px] bg-background/95 backdrop-blur-3xl border-t border-white/10 z-40 overflow-y-auto"
          >
            <div className="px-6 py-10 flex flex-col gap-8 min-h-full">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="flex flex-col gap-6"
              >
                <Link to="/" className="text-3xl font-heading font-bold text-white hover:text-primary transition-colors">Home</Link>
                
                <div className="flex flex-col gap-4">
                  <span className="text-sm text-primary font-bold uppercase tracking-widest">Services</span>
                  {serviceLinks.map((link, i) => (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + (i * 0.05) }}
                    >
                      <Link to={link.path} className="text-2xl font-heading font-medium text-gray-300 hover:text-white pl-4 border-l-2 border-white/10 hover:border-primary transition-all">
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <Link to="/gallery" className="text-3xl font-heading font-bold text-white hover:text-primary transition-colors">Gallery</Link>
                <Link to="/about" className="text-3xl font-heading font-bold text-white hover:text-primary transition-colors">About</Link>
                <Link to="/policies" className="text-3xl font-heading font-bold text-white hover:text-primary transition-colors">Policies</Link>
              </motion.div>
              
              <div className="mt-auto pt-8 border-t border-white/10 flex flex-col gap-6">
                <a href="tel:913-605-3708" className="text-xl font-medium text-gray-300 hover:text-primary transition-colors text-center">
                  +1 (913) 605-3708
                </a>
                <Link
                  to="/book"
                  className="w-full py-5 rounded-2xl bg-primary text-background font-bold text-center hover:bg-primary-hover transition-colors text-xl shadow-[0_0_30px_rgba(52,182,247,0.3)]"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
