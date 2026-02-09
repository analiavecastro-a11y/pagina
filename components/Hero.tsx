import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TEXT_CONTENT, IMAGES } from '../constants';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-stone-900">
      
      {/* Background Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/30 z-10" />
          <img 
            src={IMAGES.heroBg} 
            alt="Background" 
            className="w-full h-full object-cover opacity-80"
          />
      </motion.div>

      <div className="relative z-20 h-full flex flex-col justify-center px-6 md:px-12 max-w-[1800px] mx-auto">
         <div className="max-w-4xl">
            <motion.p 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="text-white/80 text-xs md:text-sm uppercase tracking-[0.3em] mb-6 flex items-center gap-4"
            >
                <span className="w-8 h-[1px] bg-white/50"></span>
                {TEXT_CONTENT.hero.subtitle}
            </motion.p>

            <h1 className="text-6xl md:text-8xl lg:text-[9rem] leading-[0.9] font-serif text-white mb-8 mix-blend-overlay">
                <motion.div 
                    initial={{ y: 100, opacity: 0 }} 
                    animate={{ y: 0, opacity: 1 }} 
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                >
                    Analía
                </motion.div>
                <motion.div 
                    initial={{ y: 100, opacity: 0 }} 
                    animate={{ y: 0, opacity: 1 }} 
                    transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="italic text-white/90"
                >
                    Castro
                </motion.div>
            </h1>

            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="text-white/80 text-lg md:text-2xl font-light max-w-xl leading-relaxed"
            >
                {TEXT_CONTENT.hero.intro}
            </motion.p>
         </div>
      </div>

      <motion.div 
        style={{ opacity }}
        className="absolute bottom-12 right-12 z-20 hidden md:flex items-center gap-4 text-white/50"
      >
        <span className="text-xs uppercase tracking-widest">Descubri mas</span>
        <ArrowDown className="animate-bounce" size={16} />
      </motion.div>
    </div>
  );
};

export default Hero;
