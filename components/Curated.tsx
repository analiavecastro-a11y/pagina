import React from 'react';
import { TEXT_CONTENT } from '../constants';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Curated: React.FC = () => {
  return (
    <section id="curated" className="py-32 bg-stone-100">
        <div className="container mx-auto px-6 max-w-[1400px]">
            
            {/* Header */}
            <div className="max-w-2xl mb-24">
                <span className="text-xs font-bold tracking-[0.2em] text-stone-400 mb-6 block">
                    03 — {TEXT_CONTENT.curated.title}
                </span>
                <p className="text-3xl md:text-4xl font-serif text-stone-800 leading-snug whitespace-pre-line">
                    {TEXT_CONTENT.curated.intro}
                </p>
            </div>

            {/* List */}
            <div className="space-y-4">
                {TEXT_CONTENT.curated.items.map((item, idx) => (
                    <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ margin: "-100px" }}
                        className="group relative bg-white p-8 md:p-12 hover:bg-stone-900 hover:text-white transition-colors duration-500 cursor-pointer overflow-hidden"
                    >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
                            <div className="flex items-center gap-6">
                                <span className="text-xs font-mono opacity-50">0{idx + 1}</span>
                                <div className="p-3 bg-stone-100 text-stone-900 rounded-full group-hover:bg-white/10 group-hover:text-white transition-colors">
                                    {item.icon}
                                </div>
                                <h3 className="text-2xl md:text-4xl font-serif">{item.category}</h3>
                            </div>
                            
                            <p className="max-w-md text-stone-500 group-hover:text-stone-300 font-light text-sm md:text-base transition-colors">
                                {item.text}
                            </p>

                            <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                <ArrowUpRight size={32} />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Inspiration Mini Grid */}
            <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-4">
                {TEXT_CONTENT.inspiration.items.map((item, idx) => (
                    <div key={idx} className="aspect-square bg-white flex flex-col items-center justify-center gap-4 text-stone-400 hover:text-rose-400 transition-colors border border-stone-200 hover:border-rose-200">
                        {item.icon}
                        <span className="text-xs uppercase tracking-widest text-center px-4">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default Curated;
