import React from 'react';
import { TEXT_CONTENT, IMAGES } from '../constants';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Opportunity: React.FC = () => {
  return (
    <section id="opportunity" className="relative py-32 bg-white">
      <div className="container mx-auto px-6 max-w-[1400px]">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Left Image - Sticky */}
            <div className="relative h-fit lg:sticky lg:top-32">
                <motion.div 
                    initial={{ clipPath: 'inset(100% 0 0 0)' }}
                    whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                    className="aspect-[4/5] overflow-hidden"
                >
                    <img src={IMAGES.opportunity} alt="Business" className="w-full h-full object-cover" />
                </motion.div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-rose-100 rounded-full flex items-center justify-center text-rose-900 font-serif italic text-center p-4">
                    Nueva Economía
                </div>
            </div>

            {/* Right Content - Scrollable */}
            <div className="flex flex-col justify-center py-12">
                 <span className="text-xs font-bold tracking-[0.2em] text-rose-400 mb-6 block">
                    02 — {TEXT_CONTENT.opportunity.subtitle}
                </span>
                <h2 className="text-5xl md:text-7xl font-serif text-stone-900 mb-12">
                    {TEXT_CONTENT.opportunity.title}
                </h2>
                
                <p className="text-xl text-stone-500 font-light mb-16 leading-relaxed whitespace-pre-line">
                    {TEXT_CONTENT.opportunity.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-8">
                    {TEXT_CONTENT.opportunity.features.map((feature, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-start gap-4 border-t border-stone-200 pt-6"
                        >
                            <div className="bg-stone-900 text-white rounded-full p-1 mt-1">
                                <Check size={12} />
                            </div>
                            <span className="text-lg font-serif text-stone-800">{feature}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Opportunity;
