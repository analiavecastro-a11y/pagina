import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { IMAGES } from '../constants';

const Navbar: React.FC = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const links = [
    { label: 'Mi Camino', href: '#story' },
    { label: 'Equipo en Expansión', href: '#opportunity' },
    { label: 'Elegidos', href: '#curated' },
    { label: 'Conectemos', href: '#contact' },
  ];

  return (
    <>
    <nav className="fixed top-0 left-0 right-0 z-50 py-8 px-6 md:px-12 mix-blend-difference text-white">
      <div className="flex justify-between items-center max-w-[1800px] mx-auto">
        <a href="#" className="block">
            <img src={IMAGES.logo} alt="Diamonds Global Team" className="h-10 md:h-12 w-auto brightness-0 invert" />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-12">
          {links.map((link) => (
            <a 
              key={link.label} 
              href={link.href}
              className="text-xs uppercase tracking-[0.2em] font-medium hover:opacity-50 transition-opacity"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileOpen(true)}>
          <Menu />
        </button>
      </div>
    </nav>

    {/* Mobile Menu Overlay */}
    <AnimatePresence>
        {isMobileOpen && (
            <motion.div 
                initial={{ opacity: 0, y: '-100%' }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: '-100%' }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                className="fixed inset-0 z-[60] bg-[#1a1a1a] flex flex-col items-center justify-center space-y-8"
            >
                <button className="absolute top-8 right-6 text-white" onClick={() => setIsMobileOpen(false)}>
                    <X size={32} />
                </button>
                {links.map((link) => (
                    <a 
                    key={link.label} 
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="text-4xl font-serif text-white hover:text-stone-400 transition-colors"
                    >
                    {link.label}
                    </a>
                ))}
            </motion.div>
        )}
    </AnimatePresence>
    </>
  );
};

export default Navbar;
