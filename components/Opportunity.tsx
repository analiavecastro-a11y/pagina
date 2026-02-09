import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import { IMAGES, TEXT_CONTENT } from '../constants';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8 },
};

export default function Opportunity() {
  const { title, subtitle, description, features } = TEXT_CONTENT.opportunity;

  return (
    <section id="opportunity" className="relative py-24 lg:py-32 bg-stone-900 text-white overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.opportunity}
          alt=""
          className="w-full h-full object-cover opacity-20"
          crossOrigin="anonymous"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text content */}
          <div>
            <motion.p
              {...fadeInUp}
              className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-3"
            >
              {subtitle}
            </motion.p>
            <motion.h2
              {...fadeInUp}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-white tracking-tight mb-8"
            >
              {title}
            </motion.h2>
            <motion.p
              {...fadeInUp}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-stone-300 text-base md:text-lg leading-relaxed mb-10"
            >
              {description}
            </motion.p>

            <motion.a
              {...fadeInUp}
              transition={{ duration: 0.8, delay: 0.3 }}
              href="#contact"
              className="inline-flex items-center gap-3 px-8 py-3.5 bg-white text-stone-900 text-sm tracking-wide rounded-full hover:bg-stone-100 transition-colors duration-300"
            >
              Quiero saber más
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>

          {/* Features */}
          <div className="flex flex-col gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-center gap-4 p-5 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <Heart className="w-5 h-5 text-stone-400 shrink-0" />
                <span className="text-base md:text-lg text-stone-200">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
