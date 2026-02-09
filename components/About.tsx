import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TEXT_CONTENT, IMAGES } from '../constants';

const About: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  // Map vertical scroll to horizontal movement
  // We scroll 300vh vertically, and that translates to moving the content left by roughly 2 screens
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);

  return (
    <section ref={targetRef} id="story" className="relative h-[300vh] bg-[#fcfbf9]">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        
        <motion.div style={{ x }} className="flex gap-20 md:gap-40 px-6 md:px-20 min-w-max">
            
            {/* Slide 1: Intro */}
            <div className="w-[90vw] md:w-[60vw] flex flex-col justify-center space-y-8">
                <span className="text-xs font-bold tracking-[0.2em] text-stone-400">01 — {TEXT_CONTENT.story.subtitle}</span>
                <h2 className="text-5xl md:text-7xl font-serif text-stone-900 leading-tight">
                    {TEXT_CONTENT.story.section1.heading}
                </h2>
                <div className="w-24 h-[1px] bg-stone-900"></div>
                <p className="text-xl md:text-2xl font-light text-stone-600 max-w-2xl leading-relaxed">
                    {TEXT_CONTENT.story.section1.text}
                </p>
            </div>

            {/* Slide 2: Image & Philosophy */}
            <div className="w-[90vw] md:w-[80vw] flex items-center gap-12">
                 <div className="relative w-1/2 aspect-[3/4] overflow-hidden">
                    <img src={IMAGES.story} alt="Portrait" className="w-full h-full object-cover grayscale contrast-125" />
                 </div>
                 <div className="w-1/2 space-y-6">
                    <p className="text-3xl md:text-5xl font-serif italic text-stone-800 leading-snug">
                        "{TEXT_CONTENT.story.quote}"
                    </p>
                 </div>
            </div>

            {/* Slide 3: New Economy */}
            <div className="w-[90vw] md:w-[60vw] flex flex-col justify-center bg-stone-900 text-stone-100 p-12 md:p-24 relative">
                <div className="absolute top-0 right-0 p-12 opacity-20 text-9xl font-serif italic">AC.</div>
                <h3 className="text-4xl md:text-6xl font-serif mb-8">{TEXT_CONTENT.story.section2.heading}</h3>
                <p className="text-lg md:text-xl font-light text-stone-400 leading-relaxed">
                    {TEXT_CONTENT.story.section2.text}
                </p>
            </div>
            
            {/* Extra padding for scroll end */}
            <div className="w-[10vw]"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;