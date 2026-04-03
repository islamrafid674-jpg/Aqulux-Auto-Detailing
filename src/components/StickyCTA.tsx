import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling down 400px
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Don't show on the booking page itself
  if (location.pathname === '/book') return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none"
        >
          <div className="glass-panel p-2 rounded-full flex items-center gap-2 shadow-2xl pointer-events-auto border-primary/30">
            <a 
              href="tel:913-605-3708" 
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-full text-gray-300 hover:text-white hover:bg-white/5 transition-colors text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              913-605-3708
            </a>
            <div className="hidden sm:block w-px h-6 bg-white/10" />
            <Link 
              to="/book" 
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-background font-semibold hover:bg-primary-hover transition-colors glow-effect"
            >
              <Calendar className="w-4 h-4" />
              Get a Quote
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
