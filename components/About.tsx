import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES, TEXT_CONTENT } from '../constants';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8 },
};

export default function About() {
  const { title, subtitle, section1, section2, quote } = TEXT_CONTENT.story;

  return (
    <section id="about" className="py-24 lg:py-32 bg-[#fcfbf9]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div {...fadeInUp} className="text-center mb-16 lg:mb-24">
          <p className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-3">
            {subtitle}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 tracking-tight">
            {title}
          </h2>
        </motion.div>

        {/* Two-column story */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 lg:mb-32">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src={IMAGES.story}
              alt="Analía Castro - Mi Camino"
              className="w-full aspect-[4/5] object-cover rounded-sm"
              crossOrigin="anonymous"
            />
          </motion.div>

          <motion.div {...fadeInUp} className="flex flex-col gap-8">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-stone-900 mb-4">
                {section1.heading}
              </h3>
              <p className="text-stone-600 leading-relaxed text-base md:text-lg">
                {section1.text}
              </p>
            </div>
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-stone-900 mb-4">
                {section2.heading}
              </h3>
              <p className="text-stone-600 leading-relaxed text-base md:text-lg">
                {section2.text}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl italic text-stone-700 leading-snug text-balance">
            {`"${quote}"`}
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
