import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { IMAGES, TEXT_CONTENT } from '../constants';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8 },
};

export default function Contact() {
  const { title, text, email, cta } = TEXT_CONTENT.contact;

  return (
    <footer id="contact" className="relative py-24 lg:py-32 bg-stone-900 text-white overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.contact}
          alt=""
          className="w-full h-full object-cover opacity-15"
          crossOrigin="anonymous"
        />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <motion.h2
          {...fadeInUp}
          className="font-serif text-4xl md:text-5xl lg:text-6xl text-white tracking-tight mb-6"
        >
          {title}
        </motion.h2>

        <motion.p
          {...fadeInUp}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-stone-300 text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto text-pretty"
        >
          {text}
        </motion.p>

        <motion.div
          {...fadeInUp}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center gap-6"
        >
          <a
            href="https://wa.me/5491100000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3.5 bg-white text-stone-900 text-sm tracking-wide rounded-full hover:bg-stone-100 transition-colors duration-300"
          >
            {cta}
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${email}`}
            className="text-sm text-stone-400 hover:text-white tracking-wide transition-colors duration-300"
          >
            {email}
          </a>
        </motion.div>

        {/* Footer bottom */}
        <motion.div
          {...fadeInUp}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 pt-8 border-t border-white/10"
        >
          <p className="text-xs text-stone-500 tracking-wide">
            {'Analía Castro \u00A9 2026. Todos los derechos reservados.'}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
