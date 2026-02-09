import React from 'react';
import { TEXT_CONTENT } from '../constants';
import { motion } from 'framer-motion';
import { Building2, TrendingUp, FlaskConical, DollarSign, Clock } from 'lucide-react';

const pillarsData = [
  { ...TEXT_CONTENT.pillars.company, icon: <Building2 className="w-6 h-6" /> },
  { ...TEXT_CONTENT.pillars.trends, icon: <TrendingUp className="w-6 h-6" /> },
  { ...TEXT_CONTENT.pillars.science, icon: <FlaskConical className="w-6 h-6" /> },
];

const Pillars: React.FC = () => {
  return (
    <section className="py-32 bg-stone-900 text-stone-100">
      <div className="container mx-auto px-6 max-w-[1400px]">

        {/* Top 3 pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {pillarsData.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="border border-stone-700 p-10 flex flex-col gap-6"
            >
              <div className="p-3 bg-stone-800 text-stone-300 rounded-full w-fit">
                {pillar.icon}
              </div>
              <h3 className="text-2xl font-serif">{pillar.title}</h3>
              <p className="text-stone-400 font-light leading-relaxed">{pillar.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Earnings plan */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border border-stone-700 p-10 flex flex-col gap-6"
          >
            <div className="p-3 bg-stone-800 text-stone-300 rounded-full w-fit">
              <DollarSign className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-serif">{TEXT_CONTENT.pillars.earnings.title}</h3>
            <ul className="space-y-4">
              {TEXT_CONTENT.pillars.earnings.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-stone-400 font-light leading-relaxed">
                  <span className="text-stone-500 mt-1 text-sm font-mono">0{idx + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Timing */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border border-stone-700 p-10 flex flex-col gap-6"
          >
            <div className="p-3 bg-stone-800 text-stone-300 rounded-full w-fit">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-serif">{TEXT_CONTENT.pillars.timing.title}</h3>
            <p className="text-stone-400 font-light leading-relaxed">{TEXT_CONTENT.pillars.timing.text}</p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Pillars;
