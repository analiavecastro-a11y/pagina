import React from 'react';
import { motion } from 'framer-motion';
import { TEXT_CONTENT } from '../constants';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8 },
};

export default function Curated() {
  const { title, intro, items } = TEXT_CONTENT.curated;
  const { title: inspTitle, items: inspItems } = TEXT_CONTENT.inspiration;

  return (
    <section id="curated" className="py-24 lg:py-32 bg-[#fcfbf9]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div {...fadeInUp} className="text-center mb-6">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 tracking-tight">
            {title}
          </h2>
        </motion.div>
        <motion.p
          {...fadeInUp}
          className="text-center text-stone-500 text-base md:text-lg max-w-2xl mx-auto mb-16 lg:mb-24 leading-relaxed"
        >
          {intro}
        </motion.p>

        {/* Curated items */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-24 lg:mb-32">
          {items.map((item, index) => (
            <motion.div
              key={item.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="group p-8 rounded-lg bg-white border border-stone-200/60 hover:border-stone-300 transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center text-stone-700 mb-6 group-hover:bg-stone-900 group-hover:text-white transition-all duration-300">
                {item.icon}
              </div>
              <h3 className="font-serif text-xl md:text-2xl text-stone-900 mb-3">
                {item.category}
              </h3>
              <p className="text-stone-500 leading-relaxed text-sm md:text-base">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Inspiration section */}
        <motion.div {...fadeInUp} className="text-center mb-12">
          <h3 className="font-serif text-3xl md:text-4xl text-stone-900 tracking-tight">
            {inspTitle}
          </h3>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {inspItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center gap-3 p-6 rounded-lg bg-stone-100/50 border border-stone-200/40 hover:bg-stone-100 transition-colors duration-300"
            >
              <span className="text-stone-600">{item.icon}</span>
              <span className="text-sm text-stone-600 text-center">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
