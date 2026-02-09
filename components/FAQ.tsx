import React, { useState } from 'react';
import { TEXT_CONTENT } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-32 bg-[#fcfbf9]">
      <div className="container mx-auto px-6 max-w-[900px]">

        <div className="mb-20 text-center">
          <span className="text-xs font-bold tracking-[0.2em] text-stone-400 mb-6 block">
            Preguntas Frecuentes
          </span>
          <h2 className="text-5xl md:text-7xl font-serif text-stone-900">
            Dudas comunes
          </h2>
        </div>

        <div className="space-y-2">
          {TEXT_CONTENT.faq.items.map((item, idx) => (
            <div key={idx} className="border-b border-stone-200">
              <button
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between py-8 text-left group"
              >
                <span className="text-xl md:text-2xl font-serif text-stone-800 group-hover:text-stone-600 transition-colors pr-8">
                  {item.question}
                </span>
                <div className="flex-shrink-0 text-stone-400">
                  {openIndex === idx ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-stone-500 font-light leading-relaxed max-w-2xl">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
