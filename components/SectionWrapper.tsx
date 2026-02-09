import React from 'react';
import { motion } from 'framer-motion';

interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  fullWidth?: boolean;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ children, id, className = "", fullWidth = false }) => {
  return (
    <section id={id} className={`py-20 md:py-32 relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={fullWidth ? "w-full" : "container mx-auto px-6 md:px-12 max-w-7xl"}
      >
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;