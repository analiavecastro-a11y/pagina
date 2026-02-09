import React from 'react';
import { TEXT_CONTENT, IMAGES } from '../constants';
import { Instagram, Facebook, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="relative py-32 bg-stone-900 text-white overflow-hidden">
      {/* Background Image Blurred */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img src={IMAGES.contact} alt="" className="w-full h-full object-cover grayscale" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10 text-center">
         <div className="max-w-4xl mx-auto space-y-12">
             <h2 className="text-6xl md:text-9xl font-serif italic tracking-tight">
                 {TEXT_CONTENT.contact.title}
             </h2>
             
             <p className="text-xl md:text-2xl font-light text-stone-300">
                 {TEXT_CONTENT.contact.text}
             </p>

             <div className="pt-12">
                <a 
                    href={`mailto:${TEXT_CONTENT.contact.email}`} 
                    className="inline-block border border-white/30 px-12 py-4 rounded-full text-sm uppercase tracking-[0.2em] hover:bg-white hover:text-stone-900 transition-all duration-300"
                >
                    {TEXT_CONTENT.contact.cta}
                </a>
             </div>
         </div>

         <div className="mt-32 flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-12 text-sm text-stone-500 uppercase tracking-widest">
            <div className="flex gap-8 mb-6 md:mb-0">
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-white transition-colors">Facebook</a>
            </div>
            <p>© {new Date().getFullYear()} Analía Castro</p>
         </div>
      </div>
    </footer>
  );
};

export default Contact;